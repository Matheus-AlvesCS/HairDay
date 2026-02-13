import { hoursLoad } from "../form/hours-load"

export function schedulesDay() {
  const selectedDate = document.getElementById("date")
  const date = selectedDate.value

  hoursLoad({ date })
}
