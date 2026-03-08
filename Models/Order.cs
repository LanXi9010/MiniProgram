namespace MiniProgram.Models;

public record Order
{
    public Guid Id { get; init; }
    public string Title { get; init; } = string.Empty;
    public string ServiceType { get; init; } = string.Empty;
    public string GameMode { get; init; } = string.Empty;
    public decimal Amount { get; init; }
    public string Currency { get; init; } = "CNY";
    public string CreatedBy { get; init; } = string.Empty;
    public string? Notes { get; init; }
    public DateTimeOffset CreatedAt { get; init; }
    public OrderStatus Status { get; init; } = OrderStatus.Published;
    public string? AcceptedBy { get; init; }
    public DateTimeOffset? AcceptedAt { get; init; }
    public PaymentInfo? Payment { get; init; }
    public string? CompletedBy { get; init; }
    public DateTimeOffset? CompletedAt { get; init; }
    public string? CancelledBy { get; init; }
    public DateTimeOffset? CancelledAt { get; init; }
}
