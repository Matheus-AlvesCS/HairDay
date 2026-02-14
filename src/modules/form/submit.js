import dayjs from "dayjs"
import { createSchedule } from "../../services/schedule-new"
import { schedulesDay } from "../schedules/load"

const form = document.querySelector("form")
const selectedDate = document.getElementById("date")
const scheduleDate = document.getElementById("schedule-date")
const clientName = document.getElementById("client")

const today = dayjs().format("YYYY-MM-DD")

selectedDate.value = today
selectedDate.min = today
selectedDate.max = dayjs(today).add(14, "day").format("YYYY-MM-DD")

scheduleDate.value = today

form.onsubmit = async (event) => {
  event.preventDefault()

  try {
    const id = new Date().getTime().toString()

    const name = clientName.value.trim()
    if (!name) {
      return alert("Por favor, informe seu nome!")
    }

    const hourSelected = document.querySelector(".hour-selected")
    if (!hourSelected) {
      return alert("Por favor, selecione um horário disponível!")
    }

    const [hour] = hourSelected.textContent.split(":")

    const when = dayjs(selectedDate.value).add(hour, "hour")

    await createSchedule({
      id,
      name,
      when,
    })

    await schedulesDay()
  } catch (error) {
    alert("Erro ao tentar agendar, tente novamente mais tarde.")
    console.log(error)
  }
}
