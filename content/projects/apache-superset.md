---
title: Apache Superset Contribution
summary: Fixed the world map chart's cross-filtering in Apache Superset, an open source data visualization platform with over 70K GitHub stars.
year: 2025
tech: [Python, JavaScript]
github: https://github.com/apache/superset/pull/35919
award: Merged into v6.0.0
featured: true
order: 1
---

Cross-filtering from Superset's world map chart always used CCA3 country codes,
even when the chart had been set up with a different code format.

- Fixed the filter to use the selected format, adding support for the standard **CCA2** country codes alongside CCA3.
- Changed both the Python backend, which now sends the matching code for each country, and the JavaScript world map plugin.
- The pull request was reviewed, accepted and merged into **v6.0.0**.
