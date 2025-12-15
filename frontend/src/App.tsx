import { FormEvent, useMemo, useState } from 'react';
import { createAppointment } from './api/client';

const doctors = [
  { id: 'doc-1', name: 'Dr. Martin - Médecine générale' },
  { id: 'doc-2', name: 'Dr. Dupont - Pédiatrie' },
  { id: 'doc-3', name: 'Dr. Rousseau - Cardiologie' }
];

const slots = [
  '09:00',
  '09:30',
  '10:00',
  '10:30',
  '11:00',
  '14:00',
  '14:30',
  '15:00'
];

const reasons = [
  'Consultation de suivi',
  'Première consultation',
  'Résultats d’examen',
  'Vaccination',
  'Autre'
];

function App() {
  const [selectedDoctor, setSelectedDoctor] = useState(doctors[0].id);
  const [selectedSlot, setSelectedSlot] = useState(slots[0]);
  const [selectedReason, setSelectedReason] = useState(reasons[0]);
  const [customReason, setCustomReason] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  const isCustomReason = useMemo(() => selectedReason === 'Autre', [selectedReason]);

  const displayReason = isCustomReason && customReason ? customReason : selectedReason;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatusMessage('Envoi de votre demande...');

    const response = await createAppointment({
      doctorId: selectedDoctor,
      slot: selectedSlot,
      reason: displayReason
    });

    setStatusMessage(
      `Demande enregistrée (statut ${response.status}) pour ${selectedSlot} avec ${
        doctors.find((doctor) => doctor.id === selectedDoctor)?.name
      }`
    );
  };

  const handleGoogleAuth = () => {
    // Pour l'instant, on se contente d'afficher un message.
    // L'intégration Google OAuth sera ajoutée lors de la connexion à la stack complète.
    setStatusMessage('Authentification Google simulée.');
  };

  return (
    <div className="page">
      <header className="hero">
        <div>
          <p className="label">GestiCab</p>
          <h1>Prendre rendez-vous en quelques clics</h1>
          <p className="lede">
            Choisissez votre médecin, sélectionnez un créneau disponible et précisez le motif de
            consultation. Une fois connecté via Google, vous pourrez synchroniser vos informations
            avec GestiCab.
          </p>
          <div className="actions">
            <button type="button" className="button secondary" onClick={handleGoogleAuth}>
              Continuer avec Google
            </button>
            <a className="button ghost" href="https://developers.google.com/identity" target="_blank" rel="noreferrer">
              Documentation OAuth
            </a>
          </div>
        </div>
        <div className="card">
          <p className="card-title">Synthèse du rendez-vous</p>
          <ul className="summary">
            <li>
              <span>Médecin</span>
              <strong>{doctors.find((doctor) => doctor.id === selectedDoctor)?.name}</strong>
            </li>
            <li>
              <span>Créneau</span>
              <strong>{selectedSlot}</strong>
            </li>
            <li>
              <span>Motif</span>
              <strong>{displayReason}</strong>
            </li>
          </ul>
          <p className="hint">L'appel API REST sera déclenché lors de la confirmation.</p>
        </div>
      </header>

      <main>
        <form className="form" onSubmit={handleSubmit}>
          <section>
            <h2>Sélection du médecin</h2>
            <p className="hint">Choisissez un praticien partenaire de GestiCab.</p>
            <div className="grid">
              {doctors.map((doctor) => (
                <label key={doctor.id} className={`option ${doctor.id === selectedDoctor ? 'active' : ''}`}>
                  <input
                    type="radio"
                    name="doctor"
                    value={doctor.id}
                    checked={doctor.id === selectedDoctor}
                    onChange={(event) => setSelectedDoctor(event.target.value)}
                  />
                  <span>{doctor.name}</span>
                </label>
              ))}
            </div>
          </section>

          <section>
            <h2>Créneau horaire</h2>
            <p className="hint">Les horaires sont indicatifs. Ils seront synchronisés avec l'API.</p>
            <div className="grid slots">
              {slots.map((slot) => (
                <label key={slot} className={`option ${slot === selectedSlot ? 'active' : ''}`}>
                  <input
                    type="radio"
                    name="slot"
                    value={slot}
                    checked={slot === selectedSlot}
                    onChange={(event) => setSelectedSlot(event.target.value)}
                  />
                  <span>{slot}</span>
                </label>
              ))}
            </div>
          </section>

          <section>
            <h2>Motif de consultation</h2>
            <p className="hint">Sélectionnez un motif ou décrivez-en un nouveau.</p>
            <div className="grid">
              {reasons.map((reason) => (
                <label key={reason} className={`option ${reason === selectedReason ? 'active' : ''}`}>
                  <input
                    type="radio"
                    name="reason"
                    value={reason}
                    checked={reason === selectedReason}
                    onChange={(event) => setSelectedReason(event.target.value)}
                  />
                  <span>{reason}</span>
                </label>
              ))}
            </div>
            {isCustomReason && (
              <textarea
                className="textarea"
                placeholder="Décrivez le motif de votre consultation"
                value={customReason}
                onChange={(event) => setCustomReason(event.target.value)}
                required
              />
            )}
          </section>

          <div className="form-footer">
            <button type="submit" className="button primary">
              Confirmer le rendez-vous
            </button>
            {statusMessage && <p className="status">{statusMessage}</p>}
          </div>
        </form>
      </main>
    </div>
  );
}

export default App;
