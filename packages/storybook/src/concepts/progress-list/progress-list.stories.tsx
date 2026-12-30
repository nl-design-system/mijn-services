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

export const Fout: Story = {
  name: 'Fout in een (sub)stap',
  render: () => (
    <ProgressList aria-label="Fout in een (sub)stap">
      <Step status="checked" label="Ontvangen" static />

      <Step status="error" label="In behandeling" current open dateTime="2026-05-08" dateLabel="8 mei 2026">
        <SubStep
          status="error"
          label="Review van documenten"
          dateTime="2026-05-08"
          dateLabel="8 mei 2026"
          body={
            <>
              <Paragraph>
                We kunnen uw document niet openen. Stuur het opnieuw op. Daarna gaan we verder met uw aanvraag.
              </Paragraph>
              <Link href="#">
                Document opnieuw versturen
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

export const AllesAfgerond: Story = {
  name: 'Alles afgerond',
  render: () => (
    <ProgressList aria-label="Alles afgerond">
      <Step status="checked" label="Ontvangen" static />

      <Step status="checked" label="In behandeling" dateTime="2026-05-08" dateLabel="8 mei 2026">
        <SubStep status="checked" label="Review van documenten" dateTime="2026-05-08" dateLabel="8 mei 2026" />
        <SubStep status="checked" dateTime="2026-05-10" dateLabel="10 mei 2026" label="Intern overleg" />
        <SubStep status="checked" label="Stemmen" dateTime="2026-05-09" dateLabel="9 mei 2026" />
      </Step>

      <Step
        status="checked"
        label="Resultaat"
        dateTime="2026-05-10"
        dateLabel="10 mei 2026"
        open
        body={
          <>
            <Paragraph>Uw aanvraag is goedgekeurd. </Paragraph>
            <Link href="#">
              Brief bekijken
              <Icon>
                <IconArrowRight />
              </Icon>
            </Link>
          </>
        }
      />
    </ProgressList>
  ),
};

export const EenStap: Story = {
  name: 'Één stap',
  render: () => (
    <ProgressList aria-label="Een stap">
      <Step
        status="checked"
        label="In behandeling"
        dateTime="2026-05-08"
        dateLabel="8 mei 2026"
        open
        current
        number={1}
      >
        <SubStep status="checked" label="Review van documenten" dateTime="2026-05-08" dateLabel="8 mei 2026" />
      </Step>
    </ProgressList>
  ),
};

export const GeenSubstappen: Story = {
  name: 'Geen substappen',
  render: () => (
    <ProgressList aria-label="Geen substappen">
      <Step status="checked" label="Ontvangen" static />

      <Step
        status="warning"
        label="In behandeling"
        current
        open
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
      ></Step>

      <Step status="pending" label="Resultaat" number={3} static />
    </ProgressList>
  ),
};

export const GeenDatum: Story = {
  name: 'Geen datum',
  render: () => (
    <ProgressList aria-label="Geen datum">
      <Step status="checked" label="Ontvangen" static />

      <Step status="warning" label="In behandeling" current open>
        <SubStep status="checked" label="Review van documenten" />
        <SubStep
          status="warning"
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
