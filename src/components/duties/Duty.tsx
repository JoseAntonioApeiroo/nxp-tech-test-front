import { Button, Form, Input } from "antd";
import type { DutyDto } from "../../dtos/duty.dto";
import '../../styles/duty.css'
import type { DutyFormDto } from "../../dtos/dutyForm.dto";
import { editDuty } from "../../services/duty.service";
import { useState } from "react";

export function Duty({id, name}: DutyDto) {

    const [loading, setLoading] = useState(false);

    const modifyDuty = async (newData: DutyFormDto) => {
        setLoading(true);
        await editDuty({id: id, name: newData.name});
        setLoading(false);
    }

    return (
        <Form
            name={`edit-${id}`}
            className="edit-form"
            layout="horizontal"
            onFinish={modifyDuty}
            initialValues={{name: name}}
        >
            <Form.Item
                name="name"
                rules={[{required: true, message: 'The name is required'}]}
            >
                <Input placeholder="Introduce a name"></Input>
            </Form.Item>
            <Form.Item>
                <Button className="edit-button" type="primary" htmlType="submit" loading={loading}>Edit</Button>
            </Form.Item>
        </Form>
    )
}