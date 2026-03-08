using System.Net;
using System.Net.Http.Json;
using Microsoft.AspNetCore.Mvc.Testing;

namespace MiniProgram.Tests;

public class OrderApiTests : IClassFixture<WebApplicationFactory<Program>>
{
    private readonly HttpClient _client;

    public OrderApiTests(WebApplicationFactory<Program> factory)
    {
        _client = factory.CreateClient();
    }

    [Fact]
    public async Task CreateOrderRejectsNegativeAmount()
    {
        var response = await _client.PostAsJsonAsync("/api/orders", new
        {
            title = "双排护航",
            serviceType = "陪玩",
            gameMode = "经典模式",
            amount = -1,
            createdBy = "测试用户"
        });

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
    }

    [Fact]
    public async Task PayOrderRejectsMismatchedAmount()
    {
        var createResponse = await _client.PostAsJsonAsync("/api/orders", new
        {
            title = "四排吃鸡",
            serviceType = "代打",
            gameMode = "经典模式",
            amount = 120,
            createdBy = "测试用户"
        });

        createResponse.EnsureSuccessStatusCode();
        var created = await createResponse.Content.ReadFromJsonAsync<OrderResponse>();
        Assert.NotNull(created);

        var acceptResponse = await _client.PostAsJsonAsync($"/api/orders/{created!.Id}/accept", new
        {
            memberName = "接单员"
        });

        acceptResponse.EnsureSuccessStatusCode();

        var payResponse = await _client.PostAsJsonAsync($"/api/orders/{created.Id}/pay", new
        {
            payerName = "测试用户",
            method = "微信支付",
            amount = 150
        });

        Assert.Equal(HttpStatusCode.Conflict, payResponse.StatusCode);
    }

    [Fact]
    public async Task UpdateOrderRejectsNonPublishedStatus()
    {
        var createResponse = await _client.PostAsJsonAsync("/api/orders", new
        {
            title = "战术训练",
            serviceType = "陪玩",
            gameMode = "训练场",
            amount = 80,
            createdBy = "测试用户"
        });

        createResponse.EnsureSuccessStatusCode();
        var created = await createResponse.Content.ReadFromJsonAsync<OrderResponse>();
        Assert.NotNull(created);

        var acceptResponse = await _client.PostAsJsonAsync($"/api/orders/{created!.Id}/accept", new
        {
            memberName = "接单员"
        });

        acceptResponse.EnsureSuccessStatusCode();

        var updateResponse = await _client.PutAsJsonAsync($"/api/orders/{created.Id}", new
        {
            title = "战术训练升级",
            serviceType = "陪玩",
            gameMode = "训练场",
            amount = 80,
            notes = "加练半小时"
        });

        Assert.Equal(HttpStatusCode.Conflict, updateResponse.StatusCode);
    }

    [Fact]
    public async Task CompleteOrderRejectsUnpaidStatus()
    {
        var createResponse = await _client.PostAsJsonAsync("/api/orders", new
        {
            title = "海岛护航",
            serviceType = "代打",
            gameMode = "经典模式",
            amount = 130,
            createdBy = "测试用户"
        });

        createResponse.EnsureSuccessStatusCode();
        var created = await createResponse.Content.ReadFromJsonAsync<OrderResponse>();
        Assert.NotNull(created);

        var acceptResponse = await _client.PostAsJsonAsync($"/api/orders/{created!.Id}/accept", new
        {
            memberName = "接单员"
        });

        acceptResponse.EnsureSuccessStatusCode();

        var completeResponse = await _client.PostAsJsonAsync($"/api/orders/{created.Id}/complete", new
        {
            completedBy = "接单员"
        });

        Assert.Equal(HttpStatusCode.Conflict, completeResponse.StatusCode);
    }

    private sealed class OrderResponse
    {
        public Guid Id { get; set; }
    }
}
