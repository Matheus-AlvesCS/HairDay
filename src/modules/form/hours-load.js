import dayjs from "dayjs"
import { openingHours } from "../../utils/openingHours.js"
import { hoursClick } from "./hours-click.js"

const hoursList = document.getElementById("hours")

export function hoursLoad({ date }) {
  hoursList.innerHTML = ""

  const availableHours = openingHours.map((hour) => {
    const [scheduleHour] = hour.split(":")

    const isHourPast = dayjs(date).add(scheduleHour, "hour").isBefore(dayjs())

    return {
      hour,
      available: !isHourPast,
    }
  })

  availableHours.forEach(({ hour, available }) => {
    const newLi = document.createElement("li")

    newLi.setAttribute("value", hour)
    newLi.classList.add(
      "hour",
      available ? "hour-available" : "hour-unavailable",
    )
    newLi.textContent = hour

    if (hour === "09:00") {
      hourPeriod("Manhã")
    } else if (hour === "13:00") {
      hourPeriod("Tarde")
    } else if (hour === "19:00") {
      hourPeriod("Noite")
    }

    hoursList.appendChild(newLi)
  })

  hoursClick()
}

function hourPeriod(text) {
  const newLi = document.createElement("li")

  newLi.classList.add("hour-period")
  newLi.textContent = text

  hoursList.appendChild(newLi)
}
