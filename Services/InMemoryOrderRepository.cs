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
            var orders = _orders.Values.AsEnumerable();
            if (status is not null)
            {
                orders = orders.Where(order => order.Status == status);
            }

            return orders
                .OrderByDescending(order => order.CreatedAt)
                .ToList();
        }
    }

    public bool TryGet(Guid id, out Order order)
    {
        lock (_lock)
        {
            return _orders.TryGetValue(id, out order!);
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
            _orders[order.Id] = order;
            return order;
        }
    }
}
