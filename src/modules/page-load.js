import { hoursRefresh, schedulesDay } from "./schedules/load"

addEventListener("DOMContentLoaded", () => {
  hoursRefresh()
  schedulesDay()
})
