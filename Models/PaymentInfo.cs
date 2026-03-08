namespace MiniProgram.Models;

public record PaymentInfo
{
    public string PayerName { get; init; } = string.Empty;
    public string Method { get; init; } = string.Empty;
    public string? TransactionId { get; init; }
    public decimal Amount { get; init; }
    public DateTimeOffset PaidAt { get; init; }
}
