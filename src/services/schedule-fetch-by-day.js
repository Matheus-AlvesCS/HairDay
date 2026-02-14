import dayjs from "dayjs"
import { apiConfig } from "./api-config"

export async function fetchScheduleByDay({ day }) {
  try {
    const response = await fetch(`${apiConfig.baseURL}/schedules`)
    const data = await response.json()

    const dailySchedules = data.filter((schedule) =>
      dayjs(day).isSame(schedule.when, "day"),
    )
    console.log(dailySchedules)

    return dailySchedules
  } catch (error) {
    alert(
      "Não foi possível carregar os agendamentos, tente novamente mais tarde.",
    )
    console.log(error)
  }
}
