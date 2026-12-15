---
title: 'Control dashboard and chart snapshot export and public dashboard links password enforcement with Feature Control Manager'
summary: 'Account admins can now turn off PDF and PNG export, and require a password on every public dashboard link, from Feature Control Manager.'
releaseDate: '2026-12-17'
learnMoreLink: 'https://docs.newrelic.com/docs/accounts/accounts-billing/new-relic-one-user-management/feature-control-manager/'
getStartedLink: 'https://docs.newrelic.com/docs/accounts/accounts-billing/new-relic-one-user-management/feature-control-manager/'
---

Two new settings in **Feature Control Manager** give your admins control over how dashboards leave New Relic. Both live in a single feature called **Dashboards**, and you set them for each account.

To get started, go to **Administration > Feature Control** and open the **Dashboards** feature.

## Turn off dashboard and chart export

Dashboard and chart snapshots (PDF and PNG) are served from links that don't require a login and stay valid for up to three months. If your compliance rules don't allow that, you can now turn the export off.

* **Setting:** **Dashboard and Chart Snapshot Export**
* **Default:** on, so nothing changes and the feature is available until an admin turns it off.
* **One setting for both:** it covers dashboard export and chart export (**Get as image**).
* **What users see:** PDF and PNG disappear from the **Download** dialog (JSON stays), and **Get as image** is hidden. API requests are rejected with a clear error.
* **Dashboards that use several accounts:** if any account the dashboard or chart queries has export turned off, the whole export is blocked.

## Require a password on public dashboard links

Today the password on a public dashboard link is optional. An admin can now require one.

* **Setting:** **Enforce password authorization for public dashboards**
* **Default:** off, so the password stays optional until an admin turns it on.
* **What users see:** in **Share dashboard**, the **Protect with a password** toggle is on and can't be turned off. In **Manage public link**, a link without a password can only get one added, and its expiration can't change until it has a password.
* **Who can use it:** accounts with the public dashboards entitlement.


## Before you turn them on

* **Existing links and snapshots aren't revoked.** Public links without a password created earlier stay open until they expire, or until the owner adds a password or an administrator/owners revokes the link. Snapshot URLs created before you turn export off stay reachable for up to three months. Admins can list and revoke public links one at a time.
* **Accounts created later aren't covered automatically.** Both settings are per account, so turn them on or off for new accounts too.
* **If New Relic can't verify a setting, the action is blocked** rather than allowed.


![The Dashboards feature in Feature Control, with the Dashboard and Chart Snapshot Export and Enforce password authorization for public dashboards options.](/images/fcm-dashboards-feature.webp "The Dashboards feature in Feature Control, with both options.")

<figcaption>In **Administration > Feature Control**, open the **Dashboards** feature to set both options for each account.</figcaption>

[**Learn more**](https://docs.newrelic.com/docs/accounts/accounts-billing/new-relic-one-user-management/feature-control-manager/) about Feature Control Manager.
