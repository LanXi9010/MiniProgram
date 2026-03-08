using System.ComponentModel.DataAnnotations;

namespace MiniProgram.Contracts;

public class CreateOrderRequest
{
    [Required]
    [StringLength(80)]
    public string Title { get; set; } = string.Empty;

    [Required]
    [StringLength(40)]
    public string ServiceType { get; set; } = string.Empty;

    [Required]
    [StringLength(40)]
    public string GameMode { get; set; } = string.Empty;

    [Range(0.01, 999999)]
    public decimal Amount { get; set; }

    [Required]
    [StringLength(40)]
    public string CreatedBy { get; set; } = string.Empty;

    [StringLength(200)]
    public string? Notes { get; set; }
}

public class UpdateOrderRequest
{
    [Required]
    [StringLength(80)]
    public string Title { get; set; } = string.Empty;

    [Required]
    [StringLength(40)]
    public string ServiceType { get; set; } = string.Empty;

    [Required]
    [StringLength(40)]
    public string GameMode { get; set; } = string.Empty;

    [Range(0.01, 999999)]
    public decimal Amount { get; set; }

    [StringLength(200)]
    public string? Notes { get; set; }
}

public class AcceptOrderRequest
{
    [Required]
    [StringLength(40)]
    public string MemberName { get; set; } = string.Empty;
}

public class PayOrderRequest
{
    [Required]
    [StringLength(40)]
    public string PayerName { get; set; } = string.Empty;

    [Required]
    [StringLength(20)]
    public string Method { get; set; } = string.Empty;

    [StringLength(60)]
    public string? TransactionId { get; set; }

    [Range(0.01, 999999)]
    public decimal Amount { get; set; }
}

public class CompleteOrderRequest
{
    [Required]
    [StringLength(40)]
    public string CompletedBy { get; set; } = string.Empty;
}
