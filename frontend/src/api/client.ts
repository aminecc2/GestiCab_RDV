export type AppointmentPayload = {
  doctorId: string;
  slot: string;
  reason: string;
};

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://api.gesticab.local';

export async function createAppointment(payload: AppointmentPayload) {
  // Préparation pour l'appel REST : ici on simule la réponse et le log réseau.
  // Remplacer par un appel fetch/axios lorsque l'API GestiCab sera disponible.
  console.info('Préparation requête API GestiCab', {
    endpoint: `${API_BASE_URL}/appointments`,
    payload
  });

  return Promise.resolve({
    status: 'pending',
    payload
  });
}
