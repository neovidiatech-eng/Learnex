import { Step, Stepper as FormStepper } from "react-form-stepper";

interface StepperProps {
  activeStep: number;
}

export default function Stepper({ activeStep }: StepperProps) {
  return (
    <div>
      <FormStepper
        activeStep={activeStep}
        styleConfig={{
          activeBgColor: '#163f5f',
          completedBgColor: '#10b981',
          activeTextColor: '#ffffff',
          completedTextColor: '#ffffff',
          inactiveBgColor: '#e0e0e0',
          inactiveTextColor: '#ffffff',
          size: '2em',
          circleFontSize: '1rem',
          labelFontSize: '0.875rem',
          borderRadius: '50%',
          fontWeight: 500
        }}
        connectorStyleConfig={{
          completedColor: '#10b981',
          activeColor: '#e0e0e0',
          disabledColor: '#e0e0e0',
          size: 2,
          style: 'solid'
        }}
      >
        <Step label="Basic Info" />
        <Step label="Content" />
        <Step label="Curriculum" />
        <Step label="Pricing" />
        <Step label="Publish" />
      </FormStepper>
    </div>
  )
}
