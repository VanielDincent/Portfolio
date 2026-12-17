import { ButtonLink, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="flex min-h-[70vh] flex-col items-center justify-center py-32 text-center">
      <p className="text-ember text-[clamp(5rem,16vw,10rem)] leading-none font-semibold tracking-[-0.06em]">404</p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight">This page took a different path.</h1>
      <p className="mt-3 text-muted">It doesn&apos;t exist, or it moved.</p>
      <ButtonLink href="/" className="mt-10">
        Back home
      </ButtonLink>
    </Container>
  );
}
