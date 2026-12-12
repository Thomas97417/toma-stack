import { appConfig } from "@my-better-t-app/config/app";
import { render } from "@react-email/render";
import {
  Body,
  Button,
  Column,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Img,
  Preview,
  Row,
  Section,
  Text,
} from "react-email";
import { emailCss, styles } from "./styles";

const { name, language } = appConfig;

const messages = {
  verify: {
    subject: `Verify your email for ${name}`,
    scene: "day",
    heading: "Verify your",
    emphasis: "email",
    description: `Confirm your email address to finish setting up your ${name} account.`,
    action: "Verify email",
    note: "Didn’t create an account? You can ignore this email.",
  },
  reset: {
    subject: `Reset your ${name} password`,
    scene: "night",
    heading: "Reset your",
    emphasis: "password",
    description: `We received a request to reset the password for your ${name} account.`,
    action: "Reset password",
    note: "Didn’t request a reset? You can ignore this email. Your password won’t change.",
  },
};

export type AccountEmailKind = keyof typeof messages;

// Better Auth uses one hour for both links.
const expiry = "This link expires in 1 hour.";

export async function renderAccountEmail(
  kind: AccountEmailKind,
  url: string,
  siteUrl?: string,
) {
  const message = messages[kind];
  // Local development URLs are not reachable from an inbox.
  const site = siteUrl && new URL(siteUrl);
  const assets =
    site && site.protocol === "https:" ? `${site.origin}/generated` : null;

  const html = await render(
    <Html lang={language}>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="color-scheme" content="light dark" />
        <meta name="supported-color-schemes" content="light dark" />
        <style>{emailCss}</style>
      </Head>
      <Preview>{message.description}</Preview>
      <Body className="page" style={styles.page}>
        <Row>
          <Column className="frame" style={styles.frame}>
            <Container style={styles.container}>
              <Text className="ink" style={styles.brand}>
                {assets && (
                  <Img
                    src={`${assets}/icon-180.png`}
                    alt=""
                    width="40"
                    height="40"
                    style={styles.logo}
                  />
                )}
                {name}
              </Text>
              <Section className="card" style={styles.card}>
                {assets && (
                  <Img
                    src={`${assets}/email-${message.scene}.jpg`}
                    alt=""
                    width="552"
                    style={styles.banner}
                  />
                )}
                <Row>
                  <Column className="content" style={styles.content}>
                    <Heading as="h1" className="ink title" style={styles.title}>
                      {message.heading}{" "}
                      <em className="accent" style={styles.emphasis}>
                        {message.emphasis}.
                      </em>
                    </Heading>
                    <Text className="muted" style={styles.description}>
                      {message.description}
                    </Text>
                    <Button className="action" href={url} style={styles.action}>
                      {message.action}
                      <span aria-hidden="true">&nbsp;&nbsp;→</span>
                    </Button>
                    <Text className="muted" style={styles.expiry}>
                      {expiry}
                    </Text>
                    <Hr className="divider" style={styles.divider} />
                    <Text className="muted" style={styles.note}>
                      {message.note}
                    </Text>
                  </Column>
                </Row>
              </Section>
            </Container>
          </Column>
        </Row>
      </Body>
    </Html>,
  );

  const text = [
    message.subject,
    message.description,
    message.action,
    url,
    expiry,
    message.note,
  ].join("\n\n");
  return { subject: message.subject, html, text };
}
