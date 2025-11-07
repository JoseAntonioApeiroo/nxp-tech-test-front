import * as dutiesService from '../services/duty.service'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { DutiesList } from '../components/duties/DutiesList';
import { Duty } from '../components/duties/Duty';
import { CreateDutyForm } from '../components/duties/CreateDutyForm';

jest.mock('../services/duty.service');

const mockedValues = [
    {id: '0d1739fb-4ec0-4545-8400-5addc14f7fad', name: 'Test 1'},
    {id: 'c8aef52b-7c93-436f-a891-9b1b52db4ddf', name: 'Test 2'}
]

describe('Duties component', () => {

    it('should show getted duties', async () => {
        (dutiesService.getDuties as jest.Mock).mockResolvedValue(mockedValues);

        render(<DutiesList/>);

        await waitFor(() => {
            expect(screen.getByDisplayValue('Test 1')).toBeInTheDocument();
            expect(screen.getByDisplayValue('Test 2')).toBeInTheDocument();
        });
    });

    it('should use edit form to call edit endpoit', async () => {

        (dutiesService.editDuty as jest.Mock).mockImplementation(() => {});

        render(<Duty id={mockedValues[0].id} name={mockedValues[0].name}/>);

        const input = screen.getByPlaceholderText('Introduce a name');
        const button = screen.getByText('Edit');

        fireEvent.change(input, { target: { value: 'Edited Value' }});
        fireEvent.click(button);

        await waitFor(() => {
            expect(dutiesService.editDuty).toHaveBeenCalledWith({id: mockedValues[0].id, name: 'Edited Value'});
        });
    });

    it('should use create form to call create endpoint and return created value', async () => {
        (dutiesService.insertDuty as jest.Mock).mockResolvedValue(mockedValues[0]);

        const onDutyCreatedMock = jest.fn();

        render(<CreateDutyForm onDutyCreated={onDutyCreatedMock}/>);

        const input = screen.getByPlaceholderText('Introduce a name');
        const button = screen.getByText('Create duty');

        fireEvent.change(input, { target: {value: mockedValues[0].name }});
        fireEvent.click(button);

        await waitFor(() => {
            expect(dutiesService.insertDuty).toHaveBeenCalledWith({name: mockedValues[0].name});
            expect(onDutyCreatedMock).toHaveBeenCalledWith(mockedValues[0]);
        });
    });
})