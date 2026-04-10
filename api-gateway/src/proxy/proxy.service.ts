import { createProxyMiddleware } from "http-proxy-middleware"
import { services } from "../config/services.ts"

export function createProxy(serviceName: keyof typeof services) {

 return createProxyMiddleware({
  target: services[serviceName],
  changeOrigin: true,
  pathRewrite: {
   [`^/${serviceName}`]: ""
  }
 })
}