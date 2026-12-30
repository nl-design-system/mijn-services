import { Heading } from '@nl-design-system-candidate/heading-react/css';
import { Link } from '@nl-design-system-candidate/link-react/css';
import { Paragraph } from '@nl-design-system-candidate/paragraph-react/css';
import { IconArrowRight } from '@tabler/icons-react';
import { Icon } from '@utrecht/component-library-react';
import { ProgressList, Step, SubStep } from '../index';

export function FullExample() {
  return (
    <>
      <Heading level={2} id="demo-progress-list-heading">
        Volledig voorbeeld van een Progress List
      </Heading>

      <ProgressList aria-labelledby="demo-progress-list-heading">
        <Step label="Ontvangen" status="checked"></Step>

        <Step label="In behandeling" status="warning" dateTime="2026-05-10" dateLabel="10 mei 2026" current open>
          <SubStep
            label="Review van documenten"
            status="checked"
            dateTime="2026-05-10"
            dateLabel="10 mei 2026"
          ></SubStep>
          <SubStep
            label="Intern overleg"
            status="warning"
            dateTime="2026-05-10"
            dateLabel="10 mei 2026"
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
          ></SubStep>
          <SubStep label="Stemmen" status="pending"></SubStep>
        </Step>

        <Step label="Resultaat" status="pending" number={3}></Step>
      </ProgressList>
    </>
  );
}
