import { createElement } from 'lwc';
import SyntheticRmaInstructions from 'c/syntheticRmaInstructions';

jest.mock(
    '@salesforce/label/c.Synthetic_Rma_Instructions_Submit_Button',
    () => ({ default: 'Submit demo return' }),
    { virtual: true }
);
jest.mock(
    '@salesforce/label/c.Synthetic_Rma_Instructions_Submitting_Button',
    () => ({ default: 'Submitting return…' }),
    { virtual: true }
);
jest.mock(
    '@salesforce/label/c.Synthetic_Rma_Instructions_Status_Requested',
    () => ({ default: 'Requested · demo' }),
    { virtual: true }
);
jest.mock(
    '@salesforce/label/c.Synthetic_Rma_Instructions_Response_Button',
    () => ({ default: 'Simulate response' }),
    { virtual: true }
);

describe('c-synthetic-rma-instructions RPA-10 pending feedback', () => {
    afterEach(() => {
        while (document.body.firstChild) {
            document.body.removeChild(document.body.firstChild);
        }
    });

    it('renders immediate pending feedback and disables repeat submission until the response', async () => {
        const element = createElement('c-synthetic-rma-instructions', {
            is: SyntheticRmaInstructions
        });
        document.body.appendChild(element);

        const submitButton = element.shadowRoot.querySelector('button.primary');
        expect(submitButton.textContent.trim()).toBe('Submit demo return');
        expect(submitButton.disabled).toBe(false);

        submitButton.click();
        submitButton.dispatchEvent(new MouseEvent('click', { bubbles: true, composed: true }));

        await Promise.resolve();

        const pendingButton = element.shadowRoot.querySelector('button.primary');
        expect(pendingButton.textContent.trim()).toBe('Submitting return…');
        expect(pendingButton.disabled).toBe(true);
        expect(element.shadowRoot.querySelector('.status').textContent.trim()).toBe('Requested · demo');
        expect(element.shadowRoot.querySelector('button.secondary').textContent.trim()).toBe('Simulate response');

        element.shadowRoot.querySelector('button.secondary').click();
        await Promise.resolve();

        const completedButton = element.shadowRoot.querySelector('button.primary');
        expect(completedButton.textContent.trim()).toBe('Submit demo return');
        expect(completedButton.disabled).toBe(true);
    });
});
