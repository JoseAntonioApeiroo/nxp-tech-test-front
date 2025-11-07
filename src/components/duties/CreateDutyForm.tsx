import { Button, Form, Input } from "antd";
import { useState } from "react";
import type { DutyFormDto } from "../../dtos/dutyForm.dto";
import { insertDuty } from "../../services/duty.service";
import type { DutyDto } from "../../dtos/duty.dto";

type FormProps = {
    onDutyCreated: (duty: DutyDto) => void
}

export function CreateDutyForm({ onDutyCreated }: FormProps) {
    const [loading, setLoading] = useState(false);

    const createDuty = async (duty: DutyFormDto) => {
        setLoading(true);

        try {
            const createdDuty = await insertDuty(duty);
            onDutyCreated(createdDuty);
        } catch (error) {
            console.error('Error creating duty: ', error)
        } finally {
            setLoading(false);
        }
    }

    return (
        <Form
            name="dutyForm"
            layout="vertical"
            onFinish={createDuty}
        >
            <Form.Item
                label="Name"
                name="name"
                rules={[{required: true, message: 'The name is required'}]}
            >
                <Input placeholder="Introduce a name"></Input>
            </Form.Item>
            <Form.Item>
                <Button type="primary" htmlType="submit" loading={loading} block>Create duty</Button>
            </Form.Item>
        </Form>
    );
}