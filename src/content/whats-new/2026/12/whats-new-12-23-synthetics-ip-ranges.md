---
title: 'Update to New Relic Synthetics IP ranges'
summary: 'Synthetics is planning to update the IP ranges to support new features and to predominantly align with the standard IP ranges used in New Relic. To ensure your firewall rules are current and only permit traffic from active sources, new ranges should be added to your allowlists by March 22, 2027.'
releaseDate: '2026-12-23'
learnMoreLink: 'https://docs.newrelic.com/docs/synthetics/synthetic-monitoring/administration/synthetic-public-location-ips/'
---

Synthetics is planning to update the IP ranges to support new features and to predominantly align with the standard IP ranges used in New Relic. To ensure your firewall rules are current and only permit traffic from active sources, new ranges should be added to your allowlists by March 22, 2027. Likewise, old ranges should be safely removed from your allowlists after March 22, 2027 and by June 22, 2027.

## What’s changing?

We will be migrating the IP address range for New Relic Synthetic monitors deployed in public locations to predominantly align with standard IP ranges used across other data ingest in New Relic. You can read more about public IP addresses used by Synthetics [here](/docs/synthetics/synthetic-monitoring/administration/synthetic-public-location-ips), which includes optional steps to help you take action on your systems.

## What action is required?

<table style="border-collapse: collapse; width: 100%; margin-bottom: 40px;">
  <thead>
    <tr>
      <th style="width: 35%; text-align: left; vertical-align: bottom; padding: 8px 12px; border-bottom: 2px solid rgba(128, 128, 128, 0.5);">Your Situation</th>
      <th style="text-align: left; vertical-align: bottom; padding: 8px 12px; border-bottom: 2px solid rgba(128, 128, 128, 0.5);">Action Required</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="text-align: left; vertical-align: top; padding: 8px 12px; border-bottom: 1px solid rgba(128, 128, 128, 0.3);"><strong>If you do not use IP allowlists</strong> for New Relic Synthetics.</td>
      <td style="text-align: left; vertical-align: top; padding: 8px 12px; border-bottom: 1px solid rgba(128, 128, 128, 0.3);">No action required.</td>
    </tr>
    <tr>
      <td style="text-align: left; vertical-align: top; padding: 8px 12px; border-bottom: 1px solid rgba(128, 128, 128, 0.3);"><strong>If you use IP allowlists</strong> for New Relic Synthetics traffic.</td>
      <td style="text-align: left; vertical-align: top; padding: 8px 12px; border-bottom: 1px solid rgba(128, 128, 128, 0.3);">
        <strong>Action Required:</strong>
        <ul style="margin: 8px 0 0;">
          <li>Please review your allowlist and add the new IP ranges listed in the table below <strong>before the deadline March 22, 2027</strong></li>
          <li>Please remove the decommissioned IP ranges <strong>after March 22, 2027</strong> but <strong>before the deadline June 22, 2027.</strong> We’ll be discontinuing the decommissioned IP ranges on <strong>June 22, 2027.</strong></li>
        </ul>
      </td>
    </tr>
  </tbody>
</table>

**If you allowlist Synthetics traffic:** Please find below the IP range updates required for customers allowlist configuration:

### IP Ranges to Add by March 22, 2027

<table style="border-collapse: collapse; width: 100%; margin-bottom: 40px;">
  <thead>
    <tr>
      <th style="text-align: left; vertical-align: bottom; padding: 8px 12px; border-bottom: 2px solid rgba(128, 128, 128, 0.5);">Region Name</th>
      <th style="text-align: left; vertical-align: bottom; padding: 8px 12px; border-bottom: 2px solid rgba(128, 128, 128, 0.5);">Region Location</th>
      <th style="text-align: left; vertical-align: bottom; padding: 8px 12px; border-bottom: 2px solid rgba(128, 128, 128, 0.5);">New CIDR Block Range</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="text-align: left; vertical-align: top; padding: 8px 12px; border-bottom: 1px solid rgba(128, 128, 128, 0.3);">us-east-1</td>
      <td style="text-align: left; vertical-align: top; padding: 8px 12px; border-bottom: 1px solid rgba(128, 128, 128, 0.3);">Washington, DC, USA</td>
      <td style="text-align: left; vertical-align: top; padding: 8px 12px; border-bottom: 1px solid rgba(128, 128, 128, 0.3);">152.38.136.0/24, <br> 152.38.137.0/24, <br> 152.38.138.0/26</td>
    </tr>
    <tr>
      <td style="text-align: left; vertical-align: top; padding: 8px 12px; border-bottom: 1px solid rgba(128, 128, 128, 0.3);">us-east-2</td>
      <td style="text-align: left; vertical-align: top; padding: 8px 12px; border-bottom: 1px solid rgba(128, 128, 128, 0.3);">Columbus, OH, USA</td>
      <td style="text-align: left; vertical-align: top; padding: 8px 12px; border-bottom: 1px solid rgba(128, 128, 128, 0.3);">152.38.129.192/26</td>
    </tr>
    <tr>
      <td style="text-align: left; vertical-align: top; padding: 8px 12px; border-bottom: 1px solid rgba(128, 128, 128, 0.3);">us-west-1</td>
      <td style="text-align: left; vertical-align: top; padding: 8px 12px; border-bottom: 1px solid rgba(128, 128, 128, 0.3);">San Francisco, CA, USA</td>
      <td style="text-align: left; vertical-align: top; padding: 8px 12px; border-bottom: 1px solid rgba(128, 128, 128, 0.3);">152.38.130.192/26</td>
    </tr>
    <tr>
      <td style="text-align: left; vertical-align: top; padding: 8px 12px; border-bottom: 1px solid rgba(128, 128, 128, 0.3);">us-west-2</td>
      <td style="text-align: left; vertical-align: top; padding: 8px 12px; border-bottom: 1px solid rgba(128, 128, 128, 0.3);">Portland, OR, USA</td>
      <td style="text-align: left; vertical-align: top; padding: 8px 12px; border-bottom: 1px solid rgba(128, 128, 128, 0.3);">152.38.131.192/26</td>
    </tr>
    <tr>
      <td style="text-align: left; vertical-align: top; padding: 8px 12px; border-bottom: 1px solid rgba(128, 128, 128, 0.3);">ap-southeast-2</td>
      <td style="text-align: left; vertical-align: top; padding: 8px 12px; border-bottom: 1px solid rgba(128, 128, 128, 0.3);">Sydney, Australia</td>
      <td style="text-align: left; vertical-align: top; padding: 8px 12px; border-bottom: 1px solid rgba(128, 128, 128, 0.3);">64.251.193.64/26</td>
    </tr>
    <tr>
      <td style="text-align: left; vertical-align: top; padding: 8px 12px; border-bottom: 1px solid rgba(128, 128, 128, 0.3);">ap-northeast-1</td>
      <td style="text-align: left; vertical-align: top; padding: 8px 12px; border-bottom: 1px solid rgba(128, 128, 128, 0.3);">Tokyo, JP</td>
      <td style="text-align: left; vertical-align: top; padding: 8px 12px; border-bottom: 1px solid rgba(128, 128, 128, 0.3);">64.251.204.128/25, <br> 64.251.194.96/27</td>
    </tr>
    <tr>
      <td style="text-align: left; vertical-align: top; padding: 8px 12px; border-bottom: 1px solid rgba(128, 128, 128, 0.3);">eu-central-1</td>
      <td style="text-align: left; vertical-align: top; padding: 8px 12px; border-bottom: 1px solid rgba(128, 128, 128, 0.3);">Frankfurt, Germany</td>
      <td style="text-align: left; vertical-align: top; padding: 8px 12px; border-bottom: 1px solid rgba(128, 128, 128, 0.3);">212.32.5.192/26</td>
    </tr>
    <tr>
      <td style="text-align: left; vertical-align: top; padding: 8px 12px; border-bottom: 1px solid rgba(128, 128, 128, 0.3);">eu-west-1</td>
      <td style="text-align: left; vertical-align: top; padding: 8px 12px; border-bottom: 1px solid rgba(128, 128, 128, 0.3);">Dublin, Ireland</td>
      <td style="text-align: left; vertical-align: top; padding: 8px 12px; border-bottom: 1px solid rgba(128, 128, 128, 0.3);">212.32.6.192/26</td>
    </tr>
    <tr>
      <td style="text-align: left; vertical-align: top; padding: 8px 12px; border-bottom: 1px solid rgba(128, 128, 128, 0.3);">eu-west-2</td>
      <td style="text-align: left; vertical-align: top; padding: 8px 12px; border-bottom: 1px solid rgba(128, 128, 128, 0.3);">London, England, UK</td>
      <td style="text-align: left; vertical-align: top; padding: 8px 12px; border-bottom: 1px solid rgba(128, 128, 128, 0.3);">212.32.3.128/27</td>
    </tr>
    <tr>
      <td style="text-align: left; vertical-align: top; padding: 8px 12px; border-bottom: 1px solid rgba(128, 128, 128, 0.3);">ap-east-1</td>
      <td style="text-align: left; vertical-align: top; padding: 8px 12px; border-bottom: 1px solid rgba(128, 128, 128, 0.3);">Hong Kong, HK</td>
      <td style="text-align: left; vertical-align: top; padding: 8px 12px; border-bottom: 1px solid rgba(128, 128, 128, 0.3);">3.45.3.128/27, <br> 3.45.3.64/26</td>
    </tr>
  </tbody>
</table>

### IP Ranges to Remove after March 22, 2027 by June 22, 2027

<table style="border-collapse: collapse; width: 100%; margin-bottom: 40px;">
  <thead>
    <tr>
      <th style="text-align: left; vertical-align: bottom; padding: 8px 12px; border-bottom: 2px solid rgba(128, 128, 128, 0.5);">Region Name</th>
      <th style="text-align: left; vertical-align: bottom; padding: 8px 12px; border-bottom: 2px solid rgba(128, 128, 128, 0.5);">Region Location</th>
      <th style="text-align: left; vertical-align: bottom; padding: 8px 12px; border-bottom: 2px solid rgba(128, 128, 128, 0.5);">CIDR Block Range</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="text-align: left; vertical-align: top; padding: 8px 12px; border-bottom: 1px solid rgba(128, 128, 128, 0.3);">us-east-1</td>
      <td style="text-align: left; vertical-align: top; padding: 8px 12px; border-bottom: 1px solid rgba(128, 128, 128, 0.3);">Washington, DC, USA</td>
      <td style="text-align: left; vertical-align: top; padding: 8px 12px; border-bottom: 1px solid rgba(128, 128, 128, 0.3);">44.202.178.0/24, <br> 44.202.180.0/23, <br> 44.210.68.0/24, <br> 44.210.110.0/25</td>
    </tr>
  </tbody>
</table>

Please remove these deprecated IP ranges from your allowlists after **March 22, 2027 and before the deadline of June 22, 2027**. Removing these IPs is a security best practice, as it ensures your allowlists are not overly permissive and do not include IP addresses that are no longer active which could be picked up by another third-party.

## If no action is taken?

If you do not update your allow lists by the deadline, your synthetic checks may fail to connect to your applications, leading to potential New Relic observability disruptions and alerts.

## Additional Support

We’re committed to supporting you throughout this process. If you have any questions or need further assistance, please don't hesitate to reach out to our [support team](https://support.newrelic.com/s/).

Thank you for your partnership and understanding as we work to improve your experience.
