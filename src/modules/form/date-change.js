import { hoursRefresh, schedulesDay } from "../schedules/load"

const selectedDate = document.getElementById("date")
const scheduleDate = document.getElementById("schedule-date")

selectedDate.onchange = () => hoursRefresh()
scheduleDate.onchange = () => schedulesDay()
