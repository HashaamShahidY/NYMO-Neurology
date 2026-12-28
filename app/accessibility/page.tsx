import { UtilityPage } from "@/components/core/UtilityPage";
import { SITE } from "@/lib/site/content";
import { pageMeta } from "@/lib/site/meta";

const intro = "We want everyone to be able to use this website.";
export const metadata = pageMeta({ path: "/accessibility/", title: "Accessibility | NYMO Neurology", description: "The accessibility standard the NYMO Neurology website works to, WCAG 2.2 AA, and how to tell us about any problem you find using it." });

export default function Accessibility() {
  return (
    <UtilityPage path="/accessibility/" h1="Accessibility statement" intro={intro}>
      <h2>Our standard</h2>
      <p>This website is built to meet WCAG 2.2 level AA. You can use it with a keyboard alone, every form field has a label, and focus is always visible.</p>
      <h2>Flashing and movement</h2>
      <p>Some people who visit this site may have photosensitive epilepsy. Nothing on it flashes, flickers or plays by itself, and we avoid strong stripes and busy patterns. The only movement is a short fade, and that is turned off if your device asks for reduced motion.</p>
      <h2>Tell us about a problem</h2>
      <p>If something does not work for you, call <a href={`tel:${SITE.tel}`}>{SITE.phone}</a> and we will help.</p>
    </UtilityPage>
  );
}
