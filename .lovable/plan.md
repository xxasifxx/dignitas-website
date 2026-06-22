## Plan

1. **Stop Alibaba from being selected by situation alone**
   - Remove `expo` and `credibility` from `Alibaba Gold Supplier onboarding`'s situation defaults.
   - Keep it tied only to the `Alibaba Gold Supplier` platform, so it appears only after the user explicitly selects Alibaba on Step 2.
   - Leave Step 2's Alibaba recommendation as a visual hint only, not a selected platform.

2. **Fix conflicting website defaults**
   - Remove the `5-page factory showcase website` from the generic `credibility` situation default.
   - Keep `credibility` defaulting to the `1-page mobile-first landing site` only.
   - Keep the `5-page factory showcase website` for `expo`, where a more complete brochure site makes sense.

3. **Separate situation-driven defaults from platform-driven defaults**
   - Adjust the catalog so services that should require a platform selection are not also auto-selected just because of a situation.
   - Examples: Shopify build should require Shopify or own-brand intent; marketplace listing work should require selected marketplaces.
   - Situation defaults should be foundational/legal/expo necessities only, not channel-specific add-ons.

4. **Make Step 3 show why each recommendation exists**
   - Add a small reason label for recommended/core services, e.g. `Because you picked Expo` or `Because you picked Alibaba Gold Supplier`.
   - This makes auto-included scope auditable instead of mysterious.

5. **Protect against future duplicate/conflicting defaults**
   - Add an exclusion pass in `getCoreServiceSlugs` so known alternatives do not both auto-include.
   - For owned-web, if both `digital-business-card-site` and `factory-showcase-site` would be included, keep the more specific one for the situation and drop the other.

6. **Verify the flow manually after implementation**
   - Test `expo` path: Alibaba is recommended on Step 2 but unchecked; Step 3 has no Alibaba Gold onboarding unless Alibaba is selected.
   - Test `credibility` path: only the 1-page site is preselected, not both 1-page and 5-page.
   - Test bundle deep links: prefilled services remain editable and no hidden platform selection happens.