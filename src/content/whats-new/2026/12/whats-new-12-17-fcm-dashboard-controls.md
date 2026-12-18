---
title: 'Control dashboard and chart snapshot export and public dashboard links password enforcement with Feature Control Manager'
summary: 'Account admins can now turn off PDF and PNG export, and require a password on every public dashboard link, from Feature Control Manager.'
releaseDate: '2026-12-17'
learnMoreLink: 'https://docs.newrelic.com/docs/accounts/accounts-billing/new-relic-one-user-management/feature-control-manager/'
getStartedLink: 'https://docs.newrelic.com/docs/accounts/accounts-billing/new-relic-one-user-management/feature-control-manager/'
---

We added two new settings in **Feature Control Manager** to give admins control over two New Relic dashboards features: Dashboard & Chart Snapshot Exports and Password authorization enforcement for public dashboards.

## Dashboard and Chart Snapshot Export

Dashboard and chart snapshots (PDF and PNG) are served from links that don't require a login and stay valid for up to three months. If your compliance rules don't allow that, you can now turn the export off.

To get started, go to **Administration > Feature Control** and open the **Dashboards** feature. 

* **Setting:** **Dashboard and Chart Snapshot Export**
* **Default:** on, so nothing changes and the feature is available until an admin turns it off.
* **One setting for both:** it covers dashboard export and chart export (**Get as image**).
* **What users see:** PDF and PNG disappear from the **Download** dialog (JSON stays), and **Get as image** is hidden. API requests are rejected with a clear error.
* **Dashboards that use several accounts:** if any account the dashboard or chart queries has export turned off, the whole export is blocked.

## Password authorization enforcement for public dashboards

Today the password on a public dashboard link is optional. An admin can now enforce one. 

Go to  **Administration > Feature Control** and open the **Dashboards** feature: 

* **Setting:** **Enforce password authorization for public dashboards**
* **Default:** off, so the password stays optional until an admin turns it on.
* **What users see:** in **Share dashboard**, the **Protect with a password** toggle is on and can't be turned off. In **Manage public link**, a link without a password can only get one added, and its expiration can't change until it has a password.
* **Who can use it:** accounts with the public dashboards entitlement.

![The Share dashboard dialog with the password toggle locked on. A tooltip next to the toggle reads: Your links must be password protected in this account.](/images/share-dashboard-password-enforced.webp "The Share dashboard dialog with the password toggle locked on. A tooltip next to the toggle reads: Your links must be password protected in this account.")

<figcaption>When an admin requires a password, the <strong>Protect with a password</strong> toggle in <strong>Share dashboard</strong> stays on and can't be turned off. Hover the info icon to see why.</figcaption>


## Before you turn them on

* **Existing links and snapshots aren't revoked.** Public links without a password created earlier stay open until they expire, or until the owner adds a password or an administrator/owners revokes the link. Snapshot URLs created before you turn export off stay reachable for up to three months. 
* **Accounts created later aren't covered automatically.** Both settings are per account, so turn them on or off for new accounts too.
* **If New Relic can't verify a setting, the action is blocked** rather than allowed.


![The Dashboards feature in Feature Control, with the Dashboard and Chart Snapshot Export and Enforce password authorization for public dashboards options.](/images/fcm-dashboards-feature.webp "The Dashboards feature in Feature Control, with both options.")

<figcaption>In <strong>Administration &gt; Feature Control</strong>, open the <strong>Dashboards</strong> feature to set both options for each account.</figcaption>

[**Learn more**](https://docs.newrelic.com/docs/accounts/accounts-billing/new-relic-one-user-management/feature-control-manager/) about Feature Control Manager.
