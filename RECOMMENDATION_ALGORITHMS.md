# RECOMMENDATION_ALGORITHMS.md - Intelligent Recommendation & Personalization Engine

This specification defines the mathematical models, algorithmic architectures, scoring functions, and implementation rules for the **NovaMart Recommendation & Personalization Engine**.

Any AI agent or software engineer implementing recommendation endpoints, search ranking, garment cross-selling, or tailor-matching algorithms **MUST strictly adhere to the schemas, mathematical weights, and performance constraints specified in this document**.

---

## 1. Why Bespoke Tailoring Recommendations Differ from Generic E-Commerce

Traditional e-commerce platforms (Amazon, Flipkart) recommend catalog SKUs based purely on collaborative filtering ("users who bought item X also bought item Y").

In a **Made-to-Measure Marketplace**, recommendation is a high-dimensional matching problem involving:
1. **Fabric-to-Silhouette Compatibility:** Will this fabric drape correctly for this specific neck and sleeve design?
2. **Masterji Craft Affinity & Capacity:** Which local artisan specializes in this specific cut without exceeding their weekly queue capacity?
3. **Temporal SLA Urgency:** Will the garment be stitched and delivered before the customer's high-stakes wedding or festival date?
4. **Anthropometric & Style Profile:** Neck depth, sleeve preferences, and modesty tolerances recorded in the customer's *Naap Passport*.

---

## 2. The 4 Core Algorithmic Pillars

```mermaid
graph TD
    A["Customer Context<br>(City, Fabric, Event Date, Naap Profile)"] --> B["Multi-Stage Pipeline"]
    
    subgraph "Recommendation Pipeline"
        B --> C["1. Candidate Retrieval (Filtering)<br>Location Geo-fence + Garment Specialization + Active Capacity"]
        C --> D["2. Multi-Objective Scoring<br>Craft Score + Proximity + Quality SLA + Fabric Affinity"]
        D --> E["3. Contextual Re-Ranking & Personalization<br>Festive Season Boost + User Taste Vector + Margin Optimization"]
    end
    
    E --> F["Ranked Output<br>(Top Tailors, Recommended Necklines, Smart Fabric Bundles)"]
```

---

## 3. Algorithm 1: The Masterji-Customer Match Score ($S_{\text{match}}$)

When a customer searches for a tailor or requests an artisan recommendation, the platform scores every candidate atelier using a multi-factor weighted equation:

$$S_{\text{match}}(u, t, g) = w_1 \cdot P(u, t) + w_2 \cdot C(t, g) + w_3 \cdot Q(t) + w_4 \cdot SLA(t) - w_5 \cdot L(t)$$

### Parameters & Weight Distribution:
| Component | Metric | Weight ($w_i$) | Formulation / Definition |
| :--- | :--- | :--- | :--- |
| **Proximity $P(u, t)$** | Doorstep Distance | $0.25$ | Normalized inverse haversine distance: $\max\left(0, 1 - \frac{d(u, t)}{d_{\max}}\right)$ where $d_{\max} = 25\text{ km}$. |
| **Craft Affinity $C(t, g)$** | Specialization Match | $0.30$ | Historical volume and rating for specific garment type $g$ (e.g. padded blouse vs 3-piece suit). |
| **Quality Score $Q(t)$** | Bayesian Rating | $0.20$ | Bayesian average: $\frac{C_{\text{prior}} \cdot m + \sum r_i}{C_{\text{prior}} + n}$ (prevents 1-review tailors with 5.0 from beating 500-review masters with 4.9). |
| **SLA Reliability $SLA(t)$** | On-Time Rate | $0.15$ | Percentage of historical orders delivered on or before the committed date. |
| **Active Load Penalty $L(t)$** | Capacity Fatigue | $0.10$ | Queue congestion: $\frac{\text{Active Orders in Workshop}}{\text{Maximum Safe Weekly Capacity}}$. If load $> 1.0$, tailor is deprioritized. |

### TypeScript Implementation Contract:
```typescript
export interface TailorMatchInput {
  customerLocation: { lat: number; lng: number };
  garmentType: "blouse" | "kurta" | "suit" | "trouser" | "lehenga";
  eventDate?: Date;
  tailor: {
    id: string;
    location: { lat: number; lng: number };
    specializations: string[];
    averageRating: number;
    totalReviews: number;
    onTimeDeliveryRate: number; // 0.0 to 1.0
    activeOrderCount: number;
    maxWeeklyCapacity: number;
    turnaroundDays: number;
  };
}

export function calculateMasterjiMatchScore(input: TailorMatchInput): number {
  const { customerLocation, garmentType, tailor } = input;
  
  // 1. Proximity Score (25km max radius)
  const distanceKm = haversineDistance(customerLocation, tailor.location);
  const proximityScore = Math.max(0, 1 - distanceKm / 25);

  // 2. Craft Affinity
  const isSpecialist = tailor.specializations.includes(garmentType);
  const craftScore = isSpecialist ? 1.0 : 0.3;

  // 3. Bayesian Quality Score (m=4.5, C=10)
  const bayesianRating = (10 * 4.5 + tailor.averageRating * tailor.totalReviews) / (10 + tailor.totalReviews);
  const normalizedQuality = bayesianRating / 5.0;

  // 4. SLA Reliability
  const slaScore = tailor.onTimeDeliveryRate;

  // 5. Load Penalty (Capacity Guard)
  const loadRatio = Math.min(1.5, tailor.activeOrderCount / tailor.maxWeeklyCapacity);

  // Weighted Combination
  const finalScore = (
    0.25 * proximityScore +
    0.30 * craftScore +
    0.20 * normalizedQuality +
    0.15 * slaScore -
    0.10 * loadRatio
  );

  return Math.max(0, Math.min(1, Number(finalScore.toFixed(4))));
}
```

---

## 4. Algorithm 2: Fabric-to-Silhouette Compatibility Engine

Customers frequently bring or select fabrics that structurally collapse if cut into inappropriate silhouettes. This engine suggests the optimal neckline, sleeves, and lining based on fabric physics.

### Rule & Probability Matrix:
| Fabric Type | Weight / Drape | Recommended Necklines | Recommended Lining (Astar) | Warnings / Penalties |
| :--- | :--- | :--- | :--- | :--- |
| **Heavy Brocade / Banarasi** | Stiff, Non-stretch | Boat Neck, Square Neck, High Collar | Pre-shrunk 100% Pure Cotton | Disallow fragile Cowl Neck. Mandatory double-seam margin. |
| **Chiffon / Pure Georgette** | Slippery, Ultra-light | V-Neck, Deep U with Dori | Soft Crepe or Micro-Cotton | Disallow heavy boning or stiff collars. Mandate French seams. |
| **Raw Silk / Tussar** | Medium-Heavy, Crisp | Sweetheart, Princess Cut | Pure Cotton (Washed) | Requires in-built cups/padding for shape stability. |
| **Linen / Cotton Khadi** | Breathable, Low-stretch | Mandarin Collar, Straight V | No Astar or Light Voile | Pre-wash mandatory to eliminate 4-6% initial shrinkage. |

```typescript
export interface FabricRecommendation {
  recommendedNecklines: string[];
  recommendedSleeves: string[];
  mandatoryLining: "pure_cotton" | "crepe" | "none";
  padsRecommended: boolean;
  tailorAdvisoryNote: string;
}

export function getFabricCompatibilityRules(fabricType: string): FabricRecommendation {
  switch (fabricType.toLowerCase()) {
    case "brocade":
    case "banarasi":
      return {
        recommendedNecklines: ["Boat Neck", "Square Neck", "High Collar"],
        recommendedSleeves: ["Elbow Length (10\")", "Full Length (22\")"],
        mandatoryLining: "pure_cotton",
        padsRecommended: true,
        tailorAdvisoryNote: "Stiff brocade requires pure cotton astar to prevent skin prickling and maintain structural shape.",
      };
    case "chiffon":
    case "georgette":
      return {
        recommendedNecklines: ["V-Neck", "Deep U with Dori", "Sweetheart Neck"],
        recommendedSleeves: ["Sleeveless", "Cap Sleeves (4\")"],
        mandatoryLining: "crepe",
        padsRecommended: false,
        tailorAdvisoryNote: "Delicate drape fabric requires bias-cut crepe lining and soft hem fall.",
      };
    default:
      return {
        recommendedNecklines: ["Sweetheart Neck", "Boat Neck", "Deep U with Dori"],
        recommendedSleeves: ["Elbow Length (10\")", "Sleeveless"],
        mandatoryLining: "pure_cotton",
        padsRecommended: true,
        tailorAdvisoryNote: "Standard bespoke pattern with 2-inch inner margin.",
      };
  }
}
```

---

## 5. Algorithm 3: Smart Bundle & Upsell Affinity Engine

To maximize Average Order Value (AOV) and customer convenience, this module predicts high-probability add-ons based on basket composition:

$$\text{Affinity}(Addon \mid CartItems) = \frac{P(Addon \cap CartItems)}{P(CartItems)}$$

### Real-World E-Commerce Bundling Triggers:
1. **Deep Back Neckline ($> 9\text{ inches}$) Trigger:**
   - $\rightarrow$ Auto-suggest: **"Designer Latkan + Matching Dori Bundle"** (+₹120).
   - *Rationale:* An open back without dori drops off the shoulder. 85% of offline boutique customers purchase this.
2. **Wedding Lehenga / Heavy Blouse Trigger:**
   - $\rightarrow$ Auto-suggest: **"Premium Padded Cups + Underwire Support"** (+₹180).
   - $\rightarrow$ Auto-suggest: **"Saree Fall & Pico Finishing"** (+₹149).
3. **Festive Kurta Trigger:**
   - $\rightarrow$ Auto-suggest: **"Matching Churidar / Salwar Stitching"** (+₹399).

---

## 6. Algorithm 4: Event & Festive Season SLA Filter

Indian tailoring peaks aggressively around weddings and festivals. When an order violates reasonable transit and crafting buffers, the algorithm automatically adjusts visibility:

$$\text{AvailableDays} = \text{EventDate} - \text{CurrentDate} - \text{TransitBuffer}$$

- **If $\text{AvailableDays} < 3$:** Only show tailors with **"48-Hour Express Emergency Slot"**.
- **If $3 \le \text{AvailableDays} < 6$:** Standard express tailors.
- **If $\text{AvailableDays} \ge 7$:** Full catalog with all artisanal specialists.

---

## 7. Performance & Latency Constraints

| Pipeline Stage | Target Latency | Storage Layer | Fallback Strategy |
| :--- | :--- | :--- | :--- |
| **Candidate Retrieval** | $< 10\text{ ms}$ | Redis Geo & Hash sets | Query nearest city cluster from PostgreSQL index. |
| **Scoring & Re-ranking** | $< 35\text{ ms}$ | In-memory Service Layer | Rank by pure Bayesian star rating. |
| **Total API Response** | $< 80\text{ ms}$ | Edge API Handler | Return statically cached top-rated masterjis. |

---

## 8. Development Rules for AI Agents

1. **Deterministic Contracts:** Always return typed responses conforming to `@ecom/types`. Never return unvalidated JSON blobs.
2. **Zero Hardcoded Magic Numbers:** Define all weights ($w_1, w_2, \dots$) in a centralized configuration object:
   ```typescript
   export const RECOMMENDATION_CONFIG = {
     WEIGHTS: {
       PROXIMITY: 0.25,
       CRAFT: 0.30,
       QUALITY: 0.20,
       SLA: 0.15,
       LOAD_PENALTY: 0.10,
     },
     MAX_PROXIMITY_KM: 25,
     BAYESIAN_PRIOR_WEIGHT: 10,
     BAYESIAN_PRIOR_RATING: 4.5,
   } as const;
   ```
3. **No Unexplainable Black Boxes:** In administrative dashboards and debug headers, always expose the component score breakdown (`craftScore`, `proximityScore`, `slaScore`) so engineers can audit ranking decisions.

---
*This specification governs all personalized discovery, smart bundling, and artisan-matching logic across NovaMart.*
