import { useEffect, useState } from "react"
import { Duty } from "./Duty"
import type { DutyDto } from "../../dtos/duty.dto"
import { getDuties } from "../../services/duty.service";

type DutiesListProps = {
    newDuty?: DutyDto
}

export function DutiesList({ newDuty }: DutiesListProps) {

    const [duties, setDuties] = useState<DutyDto[]>([]);

    const loadDuties = async () => {
        try {
            const data = await getDuties();
            setDuties(data);
        } catch (error) {
            console.error('Error loading duties: ', error);
        }
    }

    useEffect(() => {
        if (newDuty) {
            setDuties((prev) => [...prev, newDuty])
        }
    }, [newDuty]);

    useEffect(() => {
        loadDuties();
    }, [])

    return (
        <>
            {duties.map((duty) => (
                <Duty id={duty.id} name={duty.name} key={duty.id}></Duty>
            ))}
        </>
    )
}