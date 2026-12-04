import { Meta, StoryObj } from '@storybook/react-vite';
import './style.css';
import './index.scss';
import { ProgressList, Step, SubStep } from '.';
import { Paragraph } from '@nl-design-system-candidate/paragraph-react/css';
import { Link } from '@nl-design-system-candidate/link-react/css';
import { Icon } from '@utrecht/component-library-react';
import { IconArrowRight } from '@tabler/icons-react';

import { FullExample } from './tsx-fragments/FullExample';

const meta: Meta = {
  title: 'Concepts/Progress List',
  parameters: {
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
