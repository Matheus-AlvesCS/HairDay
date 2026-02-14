import { fetchScheduleByDay } from "../../services/schedule-fetch-by-day"
import { hoursLoad } from "../form/hours-load"

const selectedDate = document.getElementById("date")
const scheduleDate = document.getElementById("schedule-date")

export function hoursRefresh() {
  const date = selectedDate.value

  hoursLoad({ date })
}

export function schedulesDay() {
  const day = scheduleDate.value

  fetchScheduleByDay({ day })
}
