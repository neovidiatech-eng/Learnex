import { Step, Stepper as FormStepper } from "react-form-stepper";
import { useTranslation } from "react-i18next";

interface StepperProps {
  activeStep: number;
}

export default function Stepper({ activeStep }: StepperProps) {
  const { t } = useTranslation();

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
        <Step label={t('courses.stepBasicInfo', 'Basic Info')} />
        <Step label={t('courses.stepContent', 'Content')} />
        <Step label={t('courses.stepCurriculum', 'Curriculum')} />
        <Step label={t('courses.stepPricing', 'Pricing')} />
        <Step label={t('courses.stepPublish', 'Publish')} />
      </FormStepper>
    </div>
  )
}
