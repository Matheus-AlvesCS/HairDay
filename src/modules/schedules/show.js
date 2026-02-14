import dayjs from "dayjs"

const periodMorning = document.getElementById("period-morning")
const periodAfternoon = document.getElementById("period-afternoon")
const periodNight = document.getElementById("period-night")

export function schedulesShow({ dailySchedules }) {
  try {
    periodMorning.innerHTML = ""
    periodAfternoon.innerHTML = ""
    periodNight.innerHTML = ""

    dailySchedules.forEach((schedule) => {
      const newLi = document.createElement("li")
      newLi.dataset.id = schedule.id

      const time = document.createElement("strong")
      time.textContent = dayjs(schedule.when).format("HH:mm")

      const name = document.createElement("span")
      name.textContent = schedule.name

      const cancelIcon = document.createElement("img")
      cancelIcon.setAttribute("src", "./src/assets/cancel.svg")
      cancelIcon.setAttribute("alt", "cancelar agendamento")
      cancelIcon.classList.add("cancel-icon")

      newLi.append(time, name, cancelIcon)

      if (dayjs(schedule.when).hour() <= 12) {
        periodMorning.appendChild(newLi)
      } else if (
        dayjs(schedule.when).hour() > 12 &&
        dayjs(schedule.when).hour() <= 18
      ) {
        periodAfternoon.appendChild(newLi)
      } else {
        periodNight.appendChild(newLi)
      }
    })
  } catch (error) {
    alert(
      "Não foi possível exibir os agendamentos, tente novamente mais tarde.",
    )
  }
}
