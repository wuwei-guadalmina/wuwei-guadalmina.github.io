// URL oficial configurada de Google Apps Script del restaurante

// -----------------------------------------------------------------
// 6. SISTEMA DE RESERVAS (Fecha dd/mm/yyyy + Google Apps Script)
// -----------------------------------------------------------------

const GOOGLE_APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzz-O2KCMFL9ZYzryrow1-5ZA3IIyGZico8DEgzlolCYtiGWMvjGfeCyZrra2pVSokK/exec";

function getSpainNow() {
    return new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Madrid' }));
}

function isIsoMonday(isoStr) {
    if (!isoStr) return false;
    const [y, m, d] = isoStr.split('-').map(Number);
    return new Date(y, m - 1, d).getDay() === 1;
}

function getDateBoundsIso() {
    const spainNow = getSpainNow();
    const toIso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

    const maxDate = new Date(spainNow);
    maxDate.setFullYear(maxDate.getFullYear() + 1);

    return {
        todayIso: toIso(spainNow),
        maxIso: toIso(maxDate)
    };
}

function parseDdMmYyyyToIso(dateStr) {
    const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec((dateStr || '').trim());
    if (!match) return null;
    const day = parseInt(match[1], 10);
    const month = parseInt(match[2], 10);
    const year = parseInt(match[3], 10);

    if (month < 1 || month > 12 || day < 1 || day > 31 || year < 2024) return null;
    const candidate = new Date(year, month - 1, day);
    if (
        candidate.getFullYear() !== year ||
        candidate.getMonth() !== month - 1 ||
        candidate.getDate() !== day
    ) {
        return null;
    }
    return `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function updateAvailableReservationTimes() {
    const dateVal = document.getElementById('res-date')?.value || '';
    const iso = parseDdMmYyyyToIso(dateVal);
    const timeSelect = document.getElementById('res-time');
    const mondayWarning = document.getElementById('monday-closed-warning');
    const rangeWarning = document.getElementById('date-range-warning');
    const rangeWarningText = document.getElementById('date-range-warning-text');

    const spainNow = getSpainNow();
    const { todayIso, maxIso } = getDateBoundsIso();
    const isOutOfRange = Boolean(iso && (iso < todayIso || iso > maxIso));
    const isMonday = isIsoMonday(iso);

    // 1. Aviso de fecha pasada o superior a 1 año
    if (rangeWarning && rangeWarningText) {
        if (isOutOfRange) {
            rangeWarningText.textContent = iso < todayIso
                ? I18N[currentLang].pastDateToast
                : I18N[currentLang].futureDateToast;
            rangeWarning.classList.remove('hidden');
            rangeWarning.classList.add('flex');
        } else {
            rangeWarning.classList.add('hidden');
            rangeWarning.classList.remove('flex');
        }
    }

    // 2. Aviso de cierre los lunes (solo si la fecha está dentro de rango)
    if (mondayWarning) {
        if (isMonday && !isOutOfRange) {
            mondayWarning.classList.remove('hidden');
            mondayWarning.classList.add('flex');
        } else {
            mondayWarning.classList.add('hidden');
            mondayWarning.classList.remove('flex');
        }
    }

    if (!timeSelect) return;

    const nowMinutes = spainNow.getHours() * 60 + spainNow.getMinutes();

    Array.from(timeSelect.options).forEach(opt => {
        if (!opt.value) return;
        if (isOutOfRange) {
            opt.disabled = true;
        } else if (iso === todayIso) {
            const [hh, mm] = opt.value.split(':').map(Number);
            opt.disabled = (hh * 60 + mm) <= nowMinutes;
        } else {
            opt.disabled = false;
        }
    });

    if (timeSelect.selectedOptions[0]?.disabled) {
        timeSelect.value = '';
    }
}

function initReservationDefaults() {
    const dateInput = document.getElementById('res-date');
    const datePicker = document.getElementById('res-date-picker');
    const spainNow = getSpainNow();
    const { todayIso, maxIso } = getDateBoundsIso();

    const yyyy = spainNow.getFullYear();
    const mm = String(spainNow.getMonth() + 1).padStart(2, '0');
    const dd = String(spainNow.getDate()).padStart(2, '0');

    if (dateInput) dateInput.value = `${dd}/${mm}/${yyyy}`;
    if (datePicker) {
        datePicker.value = todayIso;
        datePicker.min = todayIso;
        datePicker.max = maxIso;
    }
    updateAvailableReservationTimes();
}

function formatDateInput(input) {
    let digits = input.value.replace(/\D/g, '').slice(0, 8);
    if (digits.length >= 5) {
        input.value = `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
    } else if (digits.length >= 3) {
        input.value = `${digits.slice(0, 2)}/${digits.slice(2)}`;
    } else {
        input.value = digits;
    }
    const iso = parseDdMmYyyyToIso(input.value);
    const picker = document.getElementById('res-date-picker');
    if (iso && picker) {
        picker.value = iso;
    }
    updateAvailableReservationTimes();
}

function openNativeDatePicker() {
    const picker = document.getElementById('res-date-picker');
    if (!picker) return;
    if (typeof picker.showPicker === 'function') {
        picker.showPicker();
    } else {
        picker.focus();
        picker.click();
    }
}

function syncPickerToText(picker) {
    if (!picker.value) return;
    const parts = picker.value.split('-');
    if (parts.length === 3) {
        const dateInput = document.getElementById('res-date');
        if (dateInput) {
            dateInput.value = `${parts[2]}/${parts[1]}/${parts[0]}`;
        }
    }
    updateAvailableReservationTimes();
}

function toggleCustomPrefix() {
    const prefixSelect = document.getElementById('res-phone-prefix');
    const customWrapper = document.getElementById('custom-prefix-wrapper');
    const customInput = document.getElementById('res-phone-custom-prefix');

    if (prefixSelect.value === 'other') {
        customWrapper.classList.remove('hidden');
        customWrapper.classList.add('flex');
        customInput.required = true;
        customInput.focus();
    } else {
        customWrapper.classList.add('hidden');
        customWrapper.classList.remove('flex');
        customInput.required = false;
        customInput.value = '';
    }
}

async function handleReservationSubmit(event) {
    event.preventDefault();

    const honeypot = document.getElementById('res-website')?.value || '';
    if (honeypot.trim() !== '') {
        return;
    }

    const guestsRaw = document.getElementById('res-guests').value.replace(/[^0-9]/g, '');
    const personas = parseInt(guestsRaw, 10);
    if (!personas || personas < 1) {
        document.getElementById('res-guests').focus();
        return;
    }

    const fechaDisplay = document.getElementById('res-date').value.trim();
    const fechaIso = parseDdMmYyyyToIso(fechaDisplay);
    if (!fechaIso) {
        showToast(I18N[currentLang].invalidDateToast);
        document.getElementById('res-date').focus();
        return;
    }

    /*
    if (isIsoMonday(fechaIso)) {
        showToast(I18N[currentLang].closedMondayToast);
        document.getElementById('res-date').focus();
        return;
    }
    */

    const hora = document.getElementById('res-time').value;
    if (!hora) {
        showToast(I18N[currentLang].pastTimeToast);
        document.getElementById('res-time').focus();
        return;
    }

    const spainNow = getSpainNow();
    const todayIso = `${spainNow.getFullYear()}-${String(spainNow.getMonth() + 1).padStart(2, '0')}-${String(spainNow.getDate()).padStart(2, '0')}`;
    if (fechaIso === todayIso) {
        const [hh, mm] = hora.split(':').map(Number);
        if ((hh * 60 + mm) <= (spainNow.getHours() * 60 + spainNow.getMinutes())) {
            showToast(I18N[currentLang].pastTimeToast);
            updateAvailableReservationTimes();
            return;
        }
    }

    const nombre = document.getElementById('res-name').value.trim();
    const notas = (document.getElementById('res-notes')?.value || '').trim();

    const prefixSelect = document.getElementById('res-phone-prefix').value;
    const customPrefix = document.getElementById('res-phone-custom-prefix').value.replace(/[^0-9]/g, '');
    const prefijoFinal = prefixSelect === 'other' ? `+${customPrefix}` : prefixSelect;
    const numeroLimpio = document.getElementById('res-phone').value.replace(/[^0-9]/g, '');

    if (numeroLimpio.length < 6 || (prefixSelect === 'other' && !customPrefix)) {
        document.getElementById('res-phone').focus();
        return;
    }

    const telefono = `${prefijoFinal} ${numeroLimpio}`;

    const submitBtn = document.getElementById('btn-submit-reservation');
    const submitLabel = submitBtn.querySelector('span');
    const originalBtnText = submitLabel.textContent;

    submitBtn.disabled = true;
    submitBtn.classList.add('opacity-70');
    submitLabel.textContent = I18N[currentLang].btnReservingLoading;

    const payload = {
        personas: String(personas),
        fecha: fechaIso,
        hora: hora,
        nombre: nombre,
        telefono: telefono,
        notas: notas,
        duracionMinutos: 30,
        titulo: `Reserva de ${nombre} y ${personas}P`,
        avisoMinutos: 10080
    };

    try {
        await fetch(GOOGLE_APPS_SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify(payload)
        });

        const feedbackBox = document.getElementById('reservation-feedback');
        const feedbackDetails = document.getElementById('reservation-feedback-details');
        feedbackDetails.innerHTML = `
                    <span class="inline-flex items-center gap-1.5">
                        <svg class="w-5 h-5 shrink-0 text-emerald-800" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                        <span>${fechaDisplay} ${hora}</span>
                    </span>            
                `;
        feedbackBox.classList.remove('hidden');
        document.getElementById('reservation-form').reset();
        toggleCustomPrefix();
        initReservationDefaults();
    } catch (err) {
        console.error('Error enviando reserva a Google Apps Script:', err);
        showToast('Error al conectar con el calendario');
    } finally {
        submitBtn.disabled = false;
        submitBtn.classList.remove('opacity-70');
        submitLabel.textContent = originalBtnText;
    }
}