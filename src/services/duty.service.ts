import type { DutyDto } from "../dtos/duty.dto";
import type { DutyFormDto } from "../dtos/dutyForm.dto";

const apiUrl = import.meta.env.VITE_API_URL;

export async function getDuties(): Promise<DutyDto[]> {
    const data = await fetch(`${apiUrl}/duty/getDuties`)
        .then((res) => res.json());

    return data;
}

export async function insertDuty(duty: DutyFormDto): Promise<DutyDto> {
    const data = await fetch(`${apiUrl}/duty`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(duty)
    }).then((res) => res.json())

    return data;
}

export async function editDuty(editedDuty: DutyDto) {
    await fetch(`${apiUrl}/duty`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editedDuty)
    })
}