using MiniProgram.Models;

namespace MiniProgram.Services;

public class InMemoryOrderRepository : IOrderRepository
{
    private readonly Dictionary<Guid, Order> _orders = new();
    private readonly object _lock = new();

    public IReadOnlyCollection<Order> GetAll(OrderStatus? status = null)
    {
        lock (_lock)
        {
            var orders = status is null
                ? _orders.Values
                : _orders.Values.Where(order => order.Status == status);

            return orders
                .OrderByDescending(order => order.CreatedAt)
                .ToList();
        }
    }

    public bool TryGet(Guid id, out Order? order)
    {
        lock (_lock)
        {
            return _orders.TryGetValue(id, out order);
        }
    }

    public Order Add(Order order)
    {
        lock (_lock)
        {
            _orders[order.Id] = order;
            return order;
        }
    }

    public Order Update(Order order)
    {
        lock (_lock)
        {
            if (!_orders.ContainsKey(order.Id))
            {
                throw new KeyNotFoundException($"Order {order.Id} was not found.");
            }

            _orders[order.Id] = order;
            return order;
        }
    }
}
