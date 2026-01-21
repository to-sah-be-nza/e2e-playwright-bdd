import { Before, After } from "@cucumber/cucumber";
import { CustomWorld } from "./world";

Before(async function (this: CustomWorld) {
  await this.init();

  // MOCK / interception réseau : on bloque les images pour accélérer et stabiliser les tests
  await this.page.route("**/*", (route) => {
    const url = route.request().url();
    if (url.match(/\.(png|jpg|jpeg|webp|svg)$/i)) return route.abort();
    return route.continue();
  });
});

After(async function (this: CustomWorld) {
  await this.cleanup();
});

