import { fetchScheduleByDay } from "../../services/schedule-fetch-by-day"
import { hoursLoad } from "../form/hours-load"
import { schedulesShow } from "./show"

const selectedDate = document.getElementById("date")
const scheduleDate = document.getElementById("schedule-date")

export async function hoursRefresh() {
  const date = selectedDate.value

  const dailySchedules = await fetchScheduleByDay({ day: date })

  hoursLoad({ date, dailySchedules })
}

export async function schedulesDay() {
  const day = scheduleDate.value

  const dailySchedules = await fetchScheduleByDay({ day })

  schedulesShow({ dailySchedules })
}
