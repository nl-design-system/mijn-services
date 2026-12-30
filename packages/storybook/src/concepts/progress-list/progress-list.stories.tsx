import { Link } from '@nl-design-system-candidate/link-react/css';
import { Paragraph } from '@nl-design-system-candidate/paragraph-react/css';
import { Meta, StoryObj } from '@storybook/react-vite';
import { IconArrowRight } from '@tabler/icons-react';
import { Icon } from '@utrecht/component-library-react';
import './style.css';
import './index.scss';
import { ProgressList, Step, SubStep } from '.';
import { FullExample } from './tsx-fragments/FullExample';
import '@nl-design-system-unstable/voorbeeld-design-tokens/dist/theme.css';
import '@gemeente-denhaag/design-tokens-components/dist/theme/index.css';
import '../../themes/index.scss';

const meta: Meta = {
  title: 'Concepts/Progress List',
  parameters: {
    theme: 'denhaag-theme',
    docs: {
      description: {
        component: 'Concept-opzet voor het Progress List-component.',
      },
    },
  },
};

export default meta;

type Story = StoryObj;

// Den Haag thema Full Example
export const DenHaagThema: Story = {
  name: 'Thema: Den Haag',
  parameters: { theme: 'denhaag-theme' },
  render: () => <FullExample />,
};

// Voorbeeld thema Full Example
export const VoorbeeldThema: Story = {
  name: 'Thema: Voorbeeld',
  parameters: { theme: 'voorbeeld-theme' },
  render: () => <FullExample />,
};

// Figma Scenario's
export const Scenario1: Story = {
  name: 'Figma Scenario 1: Substep met achtergrond en link',
  render: () => (
    <ProgressList aria-label="Figma scenario 1: Substep met achtergrond en link">
      <Step status="checked" label="Ontvangen" static />

      <Step status="warning" label="In behandeling" current open dateTime="2026-05-08" dateLabel="8 mei 2026">
        <SubStep
          status="warning"
          label="Review van documenten"
          dateTime="2026-05-08"
          dateLabel="8 mei 2026"
          body={
            <>
              <Paragraph>De door u aangeleverde documenten zijn niet compleet.</Paragraph>
              <Link href="#">
                Documenten bekijken
                <Icon>
                  <IconArrowRight />
                </Icon>
              </Link>
            </>
          }
        />

        <SubStep status="pending" label="Intern overleg" />
        <SubStep status="pending" label="Stemmen" />
      </Step>

      <Step status="pending" label="Resultaat" number={3} static />
    </ProgressList>
  ),
};

export const Scenario2: Story = {
  name: 'Figma Scenario 2: Waarschuwing op de tweede substap',
  render: () => (
    <ProgressList aria-label="Figma Scenario 2: waarschuwing op de tweede substap">
      <Step status="checked" label="Ontvangen" static />

      <Step status="warning" label="In behandeling" current open dateTime="2026-05-08" dateLabel="8 mei 2026">
        <SubStep status="checked" label="Review van documenten" dateTime="2026-05-08" dateLabel="8 mei 2026" />
        <SubStep
          status="warning"
          dateTime="2026-05-10"
          dateLabel="10 mei 2026"
          label="Intern overleg"
          body={
            <Paragraph>
              Momenteel is het uitzonderlijk druk. Houd hierdoor rekening met 2 weken verwerkingstijd.
            </Paragraph>
          }
        />
        <SubStep status="pending" label="Stemmen" />
      </Step>

      <Step status="pending" label="Resultaat" number={3} static />
    </ProgressList>
  ),
};

export const Scenario3: Story = {
  name: 'Figma Scenario 3: Huidige stap zonder waarschuwing',
  render: () => (
    <ProgressList aria-label="Figma Scenario 3: huidige stap zonder waarschuwing">
      <Step status="checked" label="Ontvangen" static />

      <Step
        number={2}
        status="pending"
        label="In behandeling"
        current
        open
        dateTime="2026-05-08"
        dateLabel="8 mei 2026"
      >
        <SubStep status="checked" label="Review van documenten" dateTime="2026-05-08" dateLabel="8 mei 2026" />
        <SubStep status="checked" dateTime="2026-05-10" dateLabel="10 mei 2026" label="Intern overleg" />
        <SubStep status="pending" label="Stemmen" />
      </Step>

      <Step status="pending" label="Resultaat" number={3} static />
    </ProgressList>
  ),
};

export const Scenario4: Story = {
  name: 'Figma Scenario 4: Vijf stappen',
  render: () => (
    <ProgressList aria-label="Figma Scenario 4: Vijf stappen">
      <Step status="checked" label="Verstuurd" static></Step>
      <Step status="checked" label="Ontvangen" static />

      <Step status="warning" label="In behandeling" current open dateTime="2026-05-08" dateLabel="8 mei 2026">
        <SubStep
          status="warning"
          label="Review van documenten"
          dateTime="2026-05-08"
          dateLabel="8 mei 2026"
          body={
            <Paragraph>
              Momenteel is het uitzonderlijk druk. Houd hierdoor rekening met 2 weken verwerkingstijd.
            </Paragraph>
          }
        />
        <SubStep status="pending" label="Intern overleg"></SubStep>
        <SubStep status="pending" label="Stemmen" />
      </Step>
      <Step status="pending" label="Voorlegging" number={4} static></Step>
      <Step status="pending" label="Resultaat" number={5} static />
    </ProgressList>
  ),
};

// Niet in Figma:
// [ ] Fout (eigen voorstel)
// [ ] Alles afgerond
// [ ] Eén stap
// [ ] Geen substappen
// [ ] Geen datum

// Tijd over:
// [ ] Lange labels en lange body
// [ ] Body met actieknop
// [ ] Neutrale body
// [ ] Laatste stap open, met substappen

// Later, samen met de fixes:
// [ ] Info-body en success-body
// [ ] Static stap met datum, body en substappen
// [ ] Alleen dateLabel
// [ ] Huidige substap
// [ ] Data via steps
// [ ] Donker thema

export const ScenarioX: Story = {
  name: 'Scenario X: KORTE OMSCHRIJVING',
  render: () => (
    <ProgressList aria-label="Figma scenario X">
      {/* Afgeronde stap: geen number, anders verdwijnt het vinkje */}
      <Step status="checked" label="STAP 1" static />

      {/* Huidige stap: status is pending, warning of error */}
      <Step status="pending" label="STAP 2" current open dateTime="2026-05-08" dateLabel=" mei 2026">
        <SubStep status="checked" label="SUBSTAP 1" dateTime="2026-05-08" dateLabel="8 mei 2026" />
        <SubStep
          status="warning"
          label="SUBSTAP 2"
          dateTime="2026-05-10"
          dateLabel="10 mei 2026"
          body={<Paragraph>WAT IS ER, EN WAT KAN IEMAND DOEN?</Paragraph>}
        />
        <SubStep status="pending" label="SUBSTAP 3" />
      </Step>

      {/* Stap die nog moet komen */}
      <Step status="pending" label="STAP 3" number={3} static />
    </ProgressList>
  ),
};
