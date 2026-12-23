---
title: 'Action Required - Update to New Relic Synthetics IP Ranges by March 22, 2027'
summary: 'Synthetics is planning to update the IP ranges to support new features and to align with the standard IP ranges used in New Relic. To ensure your firewall rules are current and only permit traffic from active sources, new ranges should be added to your allowlists by March 22, 2027.'
releaseDate: '2026-12-23'
learnMoreLink: 'https://docs.newrelic.com/docs/synthetics/synthetic-monitoring/administration/synthetic-public-location-ips/'
---

Synthetics is planning to update the IP ranges to support new features and to align with the standard IP ranges used in New Relic. To ensure your firewall rules are current and only permit traffic from active sources, new ranges should be added to your allowlists by March 22, 2027. Likewise, old ranges should be safely removed from your allowlists after March 22, 2027 and by June 22, 2027.

## What’s changing?

We will be migrating the IP address range for New Relic Synthetic monitors deployed in public locations to align with standard IP ranges used across other data ingest in New Relic. You can read more about public IP addresses used by Synthetics [here](/docs/synthetics/synthetic-monitoring/administration/synthetic-public-location-ips), which includes optional steps to help you take action on your systems.

## What action is required?

<table>
  <thead>
    <tr>
      <th>Your Situation</th>
      <th>Action Required</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>If you do not use IP allowlists</strong> for New Relic Synthetics.</td>
      <td>No action required.</td>
    </tr>
    <tr>
      <td><strong>If you use IP allowlists</strong> for New Relic Synthetics traffic.</td>
      <td>
        <strong>Action Required:</strong>
        <ul>
          <li>Please review your allowlist and add the new IP ranges listed in the table below <strong>before the deadline March 22, 2027</strong></li>
          <li>Please remove the decommissioned IP ranges <strong>after March 22, 2027</strong> but <strong>before the deadline June 22, 2027.</strong> We’ll be discontinuing the decommissioned IP ranges on <strong>June 22, 2027.</strong></li>
        </ul>
      </td>
    </tr>
  </tbody>
</table>

**If you allowlist Synthetics traffic:** Please find below the IP range updates required for customers allowlist configuration:

**IP Ranges to Add by March 22, 2027:**

<table>
  <thead>
    <tr>
      <th>Region Name</th>
      <th>Region Location</th>
      <th>New CIDR Block Range</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>us-east-1</td>
      <td>Washington, DC, USA</td>
      <td>152.38.136.0/24 <br> 152.38.137.0/24 <br> 152.38.138.0/26</td>
    </tr>
    <tr>
      <td>us-east-2</td>
      <td>Columbus, OH, USA</td>
      <td>152.38.129.192/26</td>
    </tr>
    <tr>
      <td>us-west-1</td>
      <td>San Francisco, CA, USA</td>
      <td>152.38.130.192/26</td>
    </tr>
    <tr>
      <td>us-west-2</td>
      <td>Portland, OR, USA</td>
      <td>152.38.131.192/26</td>
    </tr>
    <tr>
      <td>ap-southeast-2</td>
      <td>Sydney, Australia</td>
      <td>64.251.193.64/26</td>
    </tr>
    <tr>
      <td>ap-northeast-1</td>
      <td>Tokyo, JP</td>
      <td>64.251.204.128/25 <br> 64.251.194.96/27</td>
    </tr>
    <tr>
      <td>eu-central-1</td>
      <td>Frankfurt, Germany</td>
      <td>212.32.5.192/26</td>
    </tr>
    <tr>
      <td>eu-west-1</td>
      <td>Dublin, Ireland</td>
      <td>212.32.6.192/26</td>
    </tr>
    <tr>
      <td>eu-west-2</td>
      <td>London, England, UK</td>
      <td>212.32.3.128/27</td>
    </tr>
    <tr>
      <td>ap-east-1</td>
      <td>Hong Kong, HK</td>
      <td>3.45.3.128/27 <br> 3.45.3.64/26</td>
    </tr>
  </tbody>
</table>

**IP Ranges to Remove after March 22, 2027 by June 22, 2027:**

<table>
  <thead>
    <tr>
      <th>Region Name</th>
      <th>Region Location</th>
      <th>CIDR Block Range</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>us-east-1</td>
      <td>Washington, DC, USA</td>
      <td>44.202.178.0/24 <br> 44.202.180.0/23 <br> 44.210.68.0/24 <br> 44.210.110.0/25</td>
    </tr>
  </tbody>
</table>

Please remove these deprecated IP ranges from your allowlists after **March 22, 2027 and before the deadline of June 22, 2027**. Removing these IPs is a security best practice, as it ensures your allowlists are not overly permissive and do not include IP addresses that are no longer active which could be picked up by another third-party.

## If no action is taken?

If you do not update your allow lists by the deadline, your synthetic checks may fail to connect to your applications, leading to potential New Relic observability disruptions and alerts.

## Additional Support

We’re committed to supporting you throughout this process. If you have any questions or need further assistance, please don't hesitate to reach out to our [support team](https://support.newrelic.com/s/).

Thank you for your partnership and understanding as we work to improve your experience.
