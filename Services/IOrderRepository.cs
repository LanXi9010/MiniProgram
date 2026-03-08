using MiniProgram.Models;

namespace MiniProgram.Services;

public interface IOrderRepository
{
    IReadOnlyCollection<Order> GetAll(OrderStatus? status = null);
    bool TryGet(Guid id, out Order? order);
    Order Add(Order order);
    Order Update(Order order);
}
