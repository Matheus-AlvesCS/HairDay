import { apiConfig } from "./api-config.js"

export async function deleteSchedule({ id }) {
  try {
    await fetch(`${apiConfig.baseURL}/schedules/${id}`, {
      method: "DELETE",
    })

    alert("Agendamento deletado com sucesso!")
  } catch (error) {
    alert("Não foi possível remover o agendamento.")
    console.log(error)
  }
}
