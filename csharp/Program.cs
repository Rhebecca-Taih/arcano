using Microsoft.AspNetCore.Components.WebAssembly.Hosting;
using Microsoft.JSInterop;

var host = WebAssemblyHostBuilder.CreateDefault(args).Build();
await ((IJSInProcessRuntime)host.Services.GetRequiredService<IJSRuntime>()).InvokeVoidAsync("dotnetPronto");
await host.RunAsync();
