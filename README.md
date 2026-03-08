# MiniProgram
和平精英俱乐部接单买单后端接口（ASP.NET Core Web API，.NET 8）。

## 运行方式

```bash
dotnet run
```

默认启用 Swagger，访问 `https://localhost:xxxx/swagger` 可查看接口。

## 主要接口

- `POST /api/orders` 发布订单
- `GET /api/orders` 订单列表（可选 `status` 查询）
- `GET /api/orders/{id}` 订单详情
- `PUT /api/orders/{id}` 更新订单
- `POST /api/orders/{id}/accept` 接单
- `POST /api/orders/{id}/pay` 买单
- `POST /api/orders/{id}/complete` 完成订单

## 测试

```bash
dotnet test MiniProgram.Tests/MiniProgram.Tests.csproj
```
