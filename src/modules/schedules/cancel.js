import { deleteSchedule } from "../../services/schedule-delete"
import { hoursRefresh, schedulesDay } from "./load"

const periods = document.querySelectorAll(".period")

periods.forEach((period) => {
  period.addEventListener("click", async (event) => {
    if (event.target.classList.contains("cancel-icon")) {
      const parent = event.target.parentNode

      const scheduleId = parent.dataset.id

      if (scheduleId) {
        const confirmDelete = confirm(
          "Tem certeza que deseja cancelar este agendamento?",
        )

        if (confirmDelete) {
          await deleteSchedule({ id: scheduleId })

          await schedulesDay()
          await hoursRefresh()
        }
      }
    }
  })
})
