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

export const VoorbeeldVolledigeLijstStory: Story = {
  name: 'Voorbeeld: volledige lijst',
  render: () => <FullExample />,
};

export const Scenario1: Story = {
  name: 'Scenario 1: substep met achtergrond + link',
  render: () => (
    <ProgressList aria-label="Figma scenario 1">
      <Step status="checked" label="Ontvangen" static />

      <Step status="warning" label="In behandeling" current open dateTime="2026-05-10" dateLabel="8 mei, 2026">
        <SubStep
          status="warning"
          label="Review van documenten"
          dateTime="2026-05-10"
          dateLabel="8 mei, 2026"
          body={
            <Paragraph>
              Momenteel is het uitzonderlijk druk. Houd hierdoor rekening met 2 weken verwerkingstijd.{' '}
              <Link href="#">
                Documenten bekijken
                <Icon>
                  <IconArrowRight />
                </Icon>
              </Link>
            </Paragraph>
          }
        />
        <SubStep status="pending" label="Intern overleg" />
        <SubStep status="pending" label="Stemmen" />
      </Step>

      <Step status="pending" label="Resultaat" number={3} static />
    </ProgressList>
  ),
};

export const DenHaagThema: Story = {
  name: 'Thema: Den Haag',
  parameters: { theme: 'denhaag-theme' },
  render: () => <FullExample />,
};

export const VoorbeeldThema: Story = {
  name: 'Thema: Voorbeeld',
  parameters: { theme: 'voorbeeld-theme' },
  render: () => <FullExample />,
};
