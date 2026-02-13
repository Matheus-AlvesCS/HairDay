import { hoursLoad } from "./form/hours-load"
import { schedulesDay } from "./schedules/load"

const selectedDate = document.getElementById("date")
const date = selectedDate.value

addEventListener("DOMContentLoaded", () => {
  hoursLoad({ date })
  schedulesDay()
})
