import dayjs from "dayjs"

const form = document.querySelector("form")
const selectedDate = document.getElementById("date")

const today = dayjs().format("YYYY-MM-DD")

selectedDate.value = today
selectedDate.min = today
selectedDate.max = dayjs(today).add(14, "day").format("YYYY-MM-DD")

form.onsubmit = (event) => {
  event.preventDefault()

  console.log("Formulário enviado!")
}
