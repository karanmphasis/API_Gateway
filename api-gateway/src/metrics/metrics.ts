import client from "prom-client"

export const requestCounter = new client.Counter({
 name: "gateway_requests_total",
 help: "Total requests"
})