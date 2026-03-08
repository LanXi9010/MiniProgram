using Microsoft.AspNetCore.Mvc;
using MiniProgram.Contracts;
using MiniProgram.Models;
using MiniProgram.Services;

namespace MiniProgram.Controllers;

[ApiController]
[Route("api/orders")]
public class OrdersController : ControllerBase
{
    private readonly IOrderRepository _repository;

    public OrdersController(IOrderRepository repository)
    {
        _repository = repository;
    }

    [HttpGet]
    public ActionResult<IEnumerable<Order>> GetOrders([FromQuery] OrderStatus? status)
    {
        var orders = _repository.GetAll(status);
        return Ok(orders);
    }

    [HttpGet("{id:guid}")]
    public ActionResult<Order> GetOrder(Guid id)
    {
        if (!_repository.TryGet(id, out var order))
        {
            return NotFound();
        }

        return Ok(order);
    }

    [HttpPost]
    public ActionResult<Order> CreateOrder(CreateOrderRequest request)
    {
        var order = new Order
        {
            Id = Guid.NewGuid(),
            Title = request.Title.Trim(),
            ServiceType = request.ServiceType.Trim(),
            GameMode = request.GameMode.Trim(),
            Amount = request.Amount,
            CreatedBy = request.CreatedBy.Trim(),
            Notes = string.IsNullOrWhiteSpace(request.Notes) ? null : request.Notes.Trim(),
            CreatedAt = DateTimeOffset.UtcNow,
            Status = OrderStatus.Published
        };

        _repository.Add(order);
        return CreatedAtAction(nameof(GetOrder), new { id = order.Id }, order);
    }

    [HttpPut("{id:guid}")]
    public ActionResult<Order> UpdateOrder(Guid id, UpdateOrderRequest request)
    {
        if (!_repository.TryGet(id, out var existing))
        {
            return NotFound();
        }

        if (existing.Status != OrderStatus.Published)
        {
            return Conflict(new { message = "Only published orders can be updated before being accepted." });
        }

        var updated = existing with
        {
            Title = request.Title.Trim(),
            ServiceType = request.ServiceType.Trim(),
            GameMode = request.GameMode.Trim(),
            Amount = request.Amount,
            Notes = string.IsNullOrWhiteSpace(request.Notes) ? null : request.Notes.Trim()
        };

        _repository.Update(updated);
        return Ok(updated);
    }

    [HttpPost("{id:guid}/accept")]
    public ActionResult<Order> AcceptOrder(Guid id, AcceptOrderRequest request)
    {
        if (!_repository.TryGet(id, out var existing))
        {
            return NotFound();
        }

        if (existing.Status != OrderStatus.Published)
        {
            return Conflict(new { message = "Only published orders can be accepted." });
        }

        var updated = existing with
        {
            Status = OrderStatus.Accepted,
            AcceptedBy = request.MemberName.Trim(),
            AcceptedAt = DateTimeOffset.UtcNow
        };

        _repository.Update(updated);
        return Ok(updated);
    }

    [HttpPost("{id:guid}/pay")]
    public ActionResult<Order> PayOrder(Guid id, PayOrderRequest request)
    {
        if (!_repository.TryGet(id, out var existing))
        {
            return NotFound();
        }

        if (existing.Status != OrderStatus.Accepted)
        {
            return Conflict(new { message = "Only accepted orders can be paid." });
        }

        if (request.Amount != existing.Amount)
        {
            return Conflict(new { message = "Payment amount must match the order amount." });
        }

        var payment = new PaymentInfo
        {
            PayerName = request.PayerName.Trim(),
            Method = request.Method.Trim(),
            TransactionId = string.IsNullOrWhiteSpace(request.TransactionId) ? null : request.TransactionId.Trim(),
            Amount = request.Amount,
            PaidAt = DateTimeOffset.UtcNow
        };

        var updated = existing with
        {
            Status = OrderStatus.Paid,
            Payment = payment
        };

        _repository.Update(updated);
        return Ok(updated);
    }

    [HttpPost("{id:guid}/complete")]
    public ActionResult<Order> CompleteOrder(Guid id, CompleteOrderRequest request)
    {
        if (!_repository.TryGet(id, out var existing))
        {
            return NotFound();
        }

        if (existing.Status != OrderStatus.Paid)
        {
            return Conflict(new { message = "Only paid orders can be completed." });
        }

        var updated = existing with
        {
            Status = OrderStatus.Completed,
            CompletedBy = request.CompletedBy.Trim(),
            CompletedAt = DateTimeOffset.UtcNow
        };

        _repository.Update(updated);
        return Ok(updated);
    }
}
