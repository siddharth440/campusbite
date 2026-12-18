/* ==========================================================================
   CAMPUSBITE — Smart Campus Food Network
   Pure Vanilla JS + LocalStorage Interactive Prototype
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "campusbite_state_v1";
  const BASE_DELIVERY_FEE = 48; // Typical solo delivery + packaging + platform fee in INR

  // Helper to build ISO YYYY-MM-DD strings relative to today
  function getIsoDateOffset(daysOffset) {
    const d = new Date();
    d.setDate(d.getDate() + daysOffset);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  }

  // --------------------------------------------------------------------------
  // STATIC CATALOGS & DEMONSTRATION DATA
  // --------------------------------------------------------------------------

  const FOOD_CATALOG = [
    {
      id: "dish-1",
      name: "Hostel Everyday Veg Thali",
      restaurant: "Annapurna Campus Kitchen",
      zone: "Near Gate 2",
      prepMins: 18,
      category: "Combos & Thalis",
      diet: "veg",
      price: 95,
      image: "assets/veg-thali.jpg",
      satiety: 5,
      proteinRich: false,
      groupFriendly: true,
      mealTimes: ["lunch", "dinner"],
      tags: ["dal", "roti", "rice", "thali", "budget", "sabzi"],
    },
    {
      id: "dish-2",
      name: "Paneer Butter Masala Combo Thali",
      restaurant: "Tadka Junction",
      zone: "Hostel Road",
      prepMins: 22,
      category: "Combos & Thalis",
      diet: "veg",
      price: 145,
      image: "assets/hero-thali.jpg",
      satiety: 5,
      proteinRich: true,
      groupFriendly: true,
      mealTimes: ["lunch", "dinner"],
      tags: ["paneer", "naan", "roti", "thali", "combo", "raita"],
    },
    {
      id: "dish-3",
      name: "Crispy Ghee Masala Dosa",
      restaurant: "Dakshin Tiffin House",
      zone: "Academic Block Lane",
      prepMins: 15,
      category: "South Indian",
      diet: "veg",
      price: 85,
      image: "assets/masala-dosa.jpg",
      satiety: 3,
      proteinRich: false,
      groupFriendly: true,
      mealTimes: ["breakfast", "lunch", "dinner"],
      tags: ["dosa", "sambar", "chutney", "south indian", "tiffin"],
    },
    {
      id: "dish-4",
      name: "Smoky Paneer Tikka Rice Bowl",
      restaurant: "BowlCraft Express",
      zone: "Main Gate Plaza",
      prepMins: 20,
      category: "Biryani & Bowls",
      diet: "veg",
      price: 155,
      image: "assets/paneer-bowl.jpg",
      satiety: 4,
      proteinRich: true,
      groupFriendly: true,
      mealTimes: ["lunch", "dinner", "latenight"],
      tags: ["paneer", "rice bowl", "protein", "tikka"],
    },
    {
      id: "dish-5",
      name: "Homestyle Rajma Chawal Bowl",
      restaurant: "Punjabi Rasoi Co.",
      zone: "Hostel Road",
      prepMins: 16,
      category: "Biryani & Bowls",
      diet: "veg",
      price: 105,
      image: "assets/rajma-chawal.jpg",
      satiety: 4,
      proteinRich: true,
      groupFriendly: true,
      mealTimes: ["lunch", "dinner"],
      tags: ["rajma", "chawal", "rice", "comfort food", "papad"],
    },
    {
      id: "dish-6",
      name: "Amritsari Chole Bhature",
      restaurant: "Sardar Ji Chole Corner",
      zone: "College Market",
      prepMins: 18,
      category: "Combos & Thalis",
      diet: "veg",
      price: 110,
      image: "assets/chole-bhature.jpg",
      satiety: 5,
      proteinRich: false,
      groupFriendly: false,
      mealTimes: ["breakfast", "lunch"],
      tags: ["chole", "bhature", "punjabi", "brunch"],
    },
    {
      id: "dish-7",
      name: "Hyderabadi Chicken Dum Biryani",
      restaurant: "Nizam Spice Kitchen",
      zone: "Main Gate Plaza",
      prepMins: 24,
      category: "Biryani & Bowls",
      diet: "non-veg",
      price: 175,
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyderabadi_Chicken_biriyani.jpg?width=800",
      satiety: 5,
      proteinRich: true,
      groupFriendly: true,
      mealTimes: ["lunch", "dinner", "latenight"],
      tags: ["chicken", "biryani", "raita", "non-veg", "dinner"],
    },
    {
      id: "dish-8",
      name: "Double Egg Chicken Kathi Roll",
      restaurant: "Park Street Rolls",
      zone: "Night Canteen Strip",
      prepMins: 14,
      category: "Rolls & Street Food",
      diet: "non-veg",
      price: 120,
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Kathi_Roll.jpg?width=800",
      satiety: 4,
      proteinRich: true,
      groupFriendly: true,
      mealTimes: ["lunch", "dinner", "latenight"],
      tags: ["roll", "egg", "chicken", "kathi", "late night", "snack"],
    },
    {
      id: "dish-9",
      name: "Idli Vada Sambar Combo",
      restaurant: "Dakshin Tiffin House",
      zone: "Academic Block Lane",
      prepMins: 12,
      category: "South Indian",
      diet: "veg",
      price: 75,
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Sambar_idli-vada.jpg?width=800",
      satiety: 3,
      proteinRich: false,
      groupFriendly: true,
      mealTimes: ["breakfast", "lunch"],
      tags: ["idli", "vada", "sambar", "breakfast", "light"],
    },
    {
      id: "dish-10",
      name: "Kanda Poha & Cutting Chai",
      restaurant: "Chai & Nashta Point",
      zone: "Near Gate 2",
      prepMins: 10,
      category: "Breakfast & Snacks",
      diet: "veg",
      price: 65,
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Kande_pohe.jpg?width=800",
      satiety: 2,
      proteinRich: false,
      groupFriendly: true,
      mealTimes: ["breakfast", "latenight"],
      tags: ["poha", "chai", "breakfast", "snack", "cheap"],
    },
    {
      id: "dish-11",
      name: "Steamed Veg Momos (8 pcs)",
      restaurant: "Hillside Momo Cart",
      zone: "Night Canteen Strip",
      prepMins: 15,
      category: "Rolls & Street Food",
      diet: "veg",
      price: 90,
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Steamed_Momos_-_KOLKATA.jpg?width=800",
      satiety: 3,
      proteinRich: false,
      groupFriendly: true,
      mealTimes: ["dinner", "latenight"],
      tags: ["momos", "snack", "evening", "chutney", "street food"],
    },
  ];

  const CATEGORY_HIGHLIGHTS = [
    {
      name: "Combos & Thalis",
      meta: "3 meals • From ₹95",
      image: "assets/veg-thali.jpg",
    },
    {
      name: "Biryani & Bowls",
      meta: "3 bowls • From ₹105",
      image: "assets/paneer-bowl.jpg",
    },
    {
      name: "South Indian",
      meta: "2 tiffins • From ₹75",
      image: "assets/masala-dosa.jpg",
    },
    {
      name: "Rolls & Street Food",
      meta: "2 picks • From ₹90",
      image: "assets/chole-bhature.jpg",
    },
    {
      name: "Breakfast & Snacks",
      meta: "Quick fuel • From ₹65",
      image: "assets/rajma-chawal.jpg",
    },
  ];

  const CAMPUS_DEALS = [
    {
      id: "deal-1",
      title: "Hostel Dinner Pool: ₹60 Off on ₹450+",
      category: "Group-Order Deals",
      code: "HOSTEL60",
      discountAmount: 60,
      minTotal: 450,
      description: "Pool 3 or more hostelmates on one drop point and unlock flat ₹60 off plus shared delivery.",
      partner: "All Hostel Drop Zones",
      validity: "Daily 7:30 PM – 11:30 PM",
      actionType: "apply-group",
    },
    {
      id: "deal-2",
      title: "Student Lunch Saver: Thalis Under ₹110",
      category: "Affordable Lunch",
      code: "LUNCH99",
      discountAmount: 30,
      minTotal: 250,
      description: "Curated everyday veg thalis and rajma bowls priced for daily lunch routines between classes.",
      partner: "Annapurna & Punjabi Rasoi",
      validity: "Mon–Sat 12:00 PM – 3:00 PM",
      actionType: "explore-category",
      targetCategory: "Combos & Thalis",
      targetBudget: 120,
    },
    {
      id: "deal-3",
      title: "4-Friend Study Pool: ₹90 Off + Split Fee",
      category: "Group-Order Deals",
      code: "STUDY90",
      discountAmount: 90,
      minTotal: 600,
      description: "Designed for library project teams and late-night lab groups ordering together.",
      partner: "Library & Academic Blocks",
      validity: "All Week • 4+ Members",
      actionType: "apply-group",
    },
    {
      id: "deal-4",
      title: "Morning Tiffin Combo: Dosa + Idli Under ₹90",
      category: "Student Meal Combos",
      code: "TIFFIN20",
      discountAmount: 25,
      minTotal: 200,
      description: "Affordable South Indian breakfast options near Academic Block Lane before 9 AM lectures.",
      partner: "Dakshin Tiffin House",
      validity: "Daily 7:30 AM – 11:00 AM",
      actionType: "explore-category",
      targetCategory: "South Indian",
      targetBudget: 100,
    },
    {
      id: "deal-5",
      title: "BowlCraft Express Student Bowl Offer",
      category: "Restaurant Offers",
      code: "BOWL40",
      discountAmount: 40,
      minTotal: 300,
      description: "Flat ₹40 group discount when 2+ bowls or biryanis are ordered together in one campus drop.",
      partner: "BowlCraft & Nizam Kitchen",
      validity: "All Day • Campus Zone",
      actionType: "apply-group",
    },
    {
      id: "deal-6",
      title: "Exam Week Night Fuel Combos",
      category: "Student Meal Combos",
      code: "NIGHTBITE",
      discountAmount: 35,
      minTotal: 280,
      description: "Kathi rolls, steamed momos, and masala chai bundles for late-night hostel study sessions.",
      partner: "Night Canteen Strip",
      validity: "9:00 PM – 1:00 AM",
      actionType: "explore-category",
      targetCategory: "Rolls & Street Food",
      targetBudget: 130,
    },
  ];

  const PRESET_PROFILES = [
    {
      name: "Aarav Sharma",
      hostel: "Hostel Block C",
      dailyBudget: 180,
      monthlyBudget: 4500,
      diet: "all",
    },
    {
      name: "Priya Nair",
      hostel: "Girls Hostel 2",
      dailyBudget: 150,
      monthlyBudget: 3800,
      diet: "veg",
    },
    {
      name: "Rohan Kulkarni",
      hostel: "Day Scholar • Library Zone",
      dailyBudget: 200,
      monthlyBudget: 5000,
      diet: "non-veg",
    },
  ];

  const SIMULATED_FRIENDS = [
    { name: "Kabir Mehta", dishId: "dish-5" },
    { name: "Sneha Iyer", dishId: "dish-3" },
    { name: "Vikram Joshi", dishId: "dish-7" },
    { name: "Neha Gupta", dishId: "dish-11" },
    { name: "Siddharth Rao", dishId: "dish-8" },
  ];

  const GROUP_STATUS_STEPS = [
    "Collecting Orders",
    "Locked & Ready",
    "Placed (Simulated)",
    "Delivered",
  ];

  // --------------------------------------------------------------------------
  // DEFAULT PROTOTYPE STATE
  // --------------------------------------------------------------------------

  function buildDefaultGroups() {
    return [
      {
        code: "HOSTEL4",
        name: "Hostel 4 Late Dinner",
        dropPoint: "Hostel Block C Gate",
        host: "Aarav Sharma",
        targetTime: "8:30 PM Dinner",
        status: "Collecting Orders",
        appliedDealCode: "HOSTEL60",
        members: [
          {
            name: "Aarav Sharma",
            isHost: true,
            items: [{ instanceId: "item-a1", dishId: "dish-2", qty: 1 }],
          },
          {
            name: "Priya Nair",
            isHost: false,
            items: [{ instanceId: "item-p1", dishId: "dish-1", qty: 1 }],
          },
          {
            name: "Rohan Kulkarni",
            isHost: false,
            items: [{ instanceId: "item-r1", dishId: "dish-7", qty: 1 }],
          },
          {
            name: "Meera Patel",
            isHost: false,
            items: [{ instanceId: "item-m1", dishId: "dish-8", qty: 1 }],
          },
        ],
      },
      {
        code: "LIB202",
        name: "Main Library Study Pool",
        dropPoint: "Main Library Porch",
        host: "Priya Nair",
        targetTime: "In 20 mins",
        status: "Collecting Orders",
        appliedDealCode: null,
        members: [
          {
            name: "Priya Nair",
            isHost: true,
            items: [{ instanceId: "item-l1", dishId: "dish-3", qty: 1 }],
          },
          {
            name: "Devansh Verma",
            isHost: false,
            items: [{ instanceId: "item-l2", dishId: "dish-11", qty: 1 }],
          },
        ],
      },
    ];
  }

  function buildDefaultState() {
    return {
      user: { ...PRESET_PROFILES[0] },
      budget: {
        monthly: 4500,
        daily: 180,
      },
      activeGroupCode: "HOSTEL4",
      actingMemberByGroup: {
        HOSTEL4: "Aarav Sharma",
        LIB202: "Priya Nair",
      },
      groups: buildDefaultGroups(),
      expenses: [
        {
          id: "exp-1",
          title: "Hostel 4 Group Dinner Share (Paneer Combo)",
          amount: 122,
          category: "Group Order",
          date: getIsoDateOffset(0),
        },
        {
          id: "exp-2",
          title: "Kanda Poha & Cutting Chai",
          amount: 65,
          category: "Chai & Snacks",
          date: getIsoDateOffset(0),
        },
        {
          id: "exp-3",
          title: "Annapurna Everyday Veg Thali",
          amount: 95,
          category: "Campus Canteen",
          date: getIsoDateOffset(-1),
        },
        {
          id: "exp-4",
          title: "Library Study Pool (Masala Dosa)",
          amount: 97,
          category: "Group Order",
          date: getIsoDateOffset(-2),
        },
        {
          id: "exp-5",
          title: "Rajma Chawal Bowl (Solo)",
          amount: 153,
          category: "Solo Delivery",
          date: getIsoDateOffset(-4),
        },
        {
          id: "exp-6",
          title: "Idli Vada Morning Tiffin",
          amount: 75,
          category: "Campus Canteen",
          date: getIsoDateOffset(-6),
        },
      ],
      recentOrders: [
        {
          id: "ord-1",
          title: "Hostel 4 Group Order (4 members)",
          restaurant: "Tadka Junction + Campus Zone",
          amount: 122,
          saved: 48,
          dateLabel: "Yesterday, 8:40 PM",
          type: "Group Order",
        },
        {
          id: "ord-2",
          title: "Hostel Everyday Veg Thali",
          restaurant: "Annapurna Campus Kitchen",
          amount: 95,
          saved: 0,
          dateLabel: "2 days ago, 1:15 PM",
          type: "Campus Pick",
        },
        {
          id: "ord-3",
          title: "Library Pool (Masala Dosa)",
          restaurant: "Dakshin Tiffin House",
          amount: 97,
          saved: 24,
          dateLabel: "4 days ago, 4:30 PM",
          type: "Group Order",
        },
      ],
    };
  }

  // --------------------------------------------------------------------------
  // STATE PERSISTENCE & TRANSIENT UI FILTERS
  // --------------------------------------------------------------------------

  let state = loadState();
  let currentView = "home";

  const foodFilters = {
    search: "",
    category: "all",
    sort: "recommended",
    diet: "all",
    priceRange: "all",
    maxBudget: 250,
  };

  let activeDealCategory = "all";
  let activeExpenseFilter = "all";
  let assistantDiet = "all";

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const fresh = buildDefaultState();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
        return fresh;
      }
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.groups) || !parsed.user || !parsed.budget) {
        throw new Error("Invalid state shape");
      }
      return parsed;
    } catch (_err) {
      const fallback = buildDefaultState();
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(fallback));
      } catch (_writeErr) {
        // Storage unavailable; keep in memory
      }
      return fallback;
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_err) {
      // Ignore quota errors gracefully
    }
  }

  // --------------------------------------------------------------------------
  // UTILITIES & CALCULATIONS
  // --------------------------------------------------------------------------

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatINR(value) {
    return `₹${Math.round(Number(value) || 0).toLocaleString("en-IN")}`;
  }

  function getDishById(dishId) {
    return FOOD_CATALOG.find((d) => d.id === dishId) || null;
  }

  function getActiveGroup() {
    if (!state.groups.length) return null;
    const found = state.groups.find((g) => g.code === state.activeGroupCode);
    if (found) return found;
    state.activeGroupCode = state.groups[0].code;
    return state.groups[0];
  }

  function getActingMemberName(group) {
    if (!group || !group.members.length) return state.user.name;
    const chosen = state.actingMemberByGroup[group.code];
    if (chosen && group.members.some((m) => m.name === chosen)) {
      return chosen;
    }
    state.actingMemberByGroup[group.code] = group.members[0].name;
    return group.members[0].name;
  }

  /**
   * Calculates full group financials, solo vs group delivery split,
   * automatic or coupon-based group discounts, and each member's net payable.
   */
  function calculateGroupFinancials(group) {
    let itemsSubtotal = 0;
    const memberBreakdowns = group.members.map((member) => {
      let memberSubtotal = 0;
      const expandedItems = member.items
        .map((entry) => {
          const dish = getDishById(entry.dishId);
          if (!dish) return null;
          const lineTotal = dish.price * entry.qty;
          memberSubtotal += lineTotal;
          return {
            instanceId: entry.instanceId,
            dish,
            qty: entry.qty,
            lineTotal,
          };
        })
        .filter(Boolean);

      itemsSubtotal += memberSubtotal;
      return {
        name: member.name,
        isHost: member.isHost,
        items: expandedItems,
        subtotal: memberSubtotal,
      };
    });

    const activeContributors = memberBreakdowns.filter((m) => m.subtotal > 0);
    const splitCount = Math.max(activeContributors.length, 1);
    const totalDeliveryFee = itemsSubtotal > 0 ? BASE_DELIVERY_FEE : 0;

    // Determine group discount: applied Campus Deal (if minTotal met) OR automatic pooled tier
    let discountAmount = 0;
    let discountLabel = "No group discount yet";

    if (group.appliedDealCode) {
      const deal = CAMPUS_DEALS.find((d) => d.code === group.appliedDealCode);
      if (deal && itemsSubtotal >= deal.minTotal) {
        discountAmount = deal.discountAmount;
        discountLabel = `Promo ${deal.code} (-${formatINR(discountAmount)})`;
      } else if (deal) {
        discountLabel = `${deal.code} unlocks at ${formatINR(deal.minTotal)}`;
      }
    }

    if (discountAmount === 0 && itemsSubtotal >= 600) {
      discountAmount = 90;
      discountLabel = "Auto Group Tier (₹600+ pool)";
    } else if (discountAmount === 0 && itemsSubtotal >= 350) {
      discountAmount = 40;
      discountLabel = "Auto Group Tier (₹350+ pool)";
    }

    const deliveryPerContributor = itemsSubtotal > 0 ? Math.round(totalDeliveryFee / splitCount) : 0;
    const discountPerContributor = itemsSubtotal > 0 ? Math.round(discountAmount / splitCount) : 0;

    const enrichedMembers = memberBreakdowns.map((m) => {
      if (m.subtotal === 0) {
        return {
          ...m,
          deliveryShare: 0,
          discountShare: 0,
          netPayable: 0,
        };
      }
      const netPayable = Math.max(0, m.subtotal + deliveryPerContributor - discountPerContributor);
      return {
        ...m,
        deliveryShare: deliveryPerContributor,
        discountShare: discountPerContributor,
        netPayable,
      };
    });

    const combinedTotal = Math.max(0, itemsSubtotal + totalDeliveryFee - discountAmount);
    const deliverySavedPerPerson = itemsSubtotal > 0 ? Math.max(0, BASE_DELIVERY_FEE - deliveryPerContributor) : 0;

    return {
      itemsSubtotal,
      totalDeliveryFee,
      deliveryPerContributor,
      deliverySavedPerPerson,
      discountAmount,
      discountLabel,
      combinedTotal,
      splitCount,
      memberBreakdowns: enrichedMembers,
    };
  }

  function calculateExpenseMetrics() {
    const todayIso = getIsoDateOffset(0);
    const currentMonthPrefix = todayIso.slice(0, 7); // YYYY-MM

    let dailySpent = 0;
    let monthlySpent = 0;
    let monthlyCount = 0;

    state.expenses.forEach((exp) => {
      const amt = Number(exp.amount) || 0;
      if (exp.date === todayIso) {
        dailySpent += amt;
      }
      if (String(exp.date).startsWith(currentMonthPrefix)) {
        monthlySpent += amt;
        monthlyCount += 1;
      }
    });

    const monthlyBudget = Number(state.budget.monthly) || 4500;
    const dailyBudget = Number(state.budget.daily) || 180;
    const remainingMonthly = monthlyBudget - monthlySpent;
    const pctUsed = monthlyBudget > 0 ? Math.round((monthlySpent / monthlyBudget) * 100) : 0;

    return {
      dailySpent,
      monthlySpent,
      monthlyCount,
      monthlyBudget,
      dailyBudget,
      remainingMonthly,
      pctUsed,
    };
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast-notification");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 3200);
  }

  // --------------------------------------------------------------------------
  // NAVIGATION & VIEW SWITCHING
  // --------------------------------------------------------------------------

  const VALID_VIEWS = new Set([
    "home",
    "explore",
    "group-orders",
    "deals",
    "dashboard",
    "expenses",
    "assistant",
  ]);

  function navigateTo(viewName, updateHash = true) {
    const target = VALID_VIEWS.has(viewName) ? viewName : "home";
    currentView = target;

    document.querySelectorAll(".view-section").forEach((sec) => {
      const isMatch = sec.id === `view-${target}`;
      sec.hidden = !isMatch;
      sec.classList.toggle("is-active", isMatch);
    });

    document.querySelectorAll("[data-nav]").forEach((el) => {
      if (el.classList.contains("nav-link") || el.classList.contains("mobile-nav-link")) {
        el.classList.toggle("is-active", el.dataset.nav === target);
      }
    });

    // Close mobile drawer on navigate
    const drawer = document.getElementById("mobile-drawer");
    const toggle = document.getElementById("mobile-menu-toggle");
    if (drawer && !drawer.hidden) {
      drawer.hidden = true;
      if (toggle) toggle.setAttribute("aria-expanded", "false");
    }

    if (updateHash && window.location.hash !== `#${target}`) {
      history.replaceState(null, "", `#${target}`);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
    renderActiveView();
  }

  function renderActiveView() {
    renderHeaderMeta();
    if (currentView === "home") renderHomeView();
    if (currentView === "dashboard") renderDashboardView();
    if (currentView === "explore") renderExploreView();
    if (currentView === "group-orders") renderGroupOrdersView();
    if (currentView === "deals") renderDealsView();
    if (currentView === "expenses") renderExpensesView();
    if (currentView === "assistant") renderAssistantView();
  }

  // --------------------------------------------------------------------------
  // RENDER: HEADER
  // --------------------------------------------------------------------------

  function renderHeaderMeta() {
    const activeGroup = getActiveGroup();
    const groupLabel = document.getElementById("header-group-label");
    const groupCount = document.getElementById("nav-group-count");
    const userLabel = document.getElementById("header-user-label");

    if (groupLabel) {
      groupLabel.textContent = activeGroup ? activeGroup.code : "New Group";
    }
    if (groupCount) {
      groupCount.textContent = activeGroup ? String(activeGroup.members.length) : "0";
    }
    if (userLabel) {
      const firstName = state.user.name.split(" ")[0] || "Student";
      userLabel.textContent = `${firstName} • ₹${state.budget.daily}/d`;
    }
  }

  // --------------------------------------------------------------------------
  // RENDER: HOME LANDING VIEW
  // --------------------------------------------------------------------------

  function renderHomeView() {
    // Update live hero group snapshot
    const activeGroup = getActiveGroup();
    if (activeGroup) {
      const fin = calculateGroupFinancials(activeGroup);
      document.getElementById("hero-snap-name").textContent = activeGroup.name;
      document.getElementById("hero-snap-code").textContent = activeGroup.code;
      document.getElementById("hero-snap-members").textContent = `${activeGroup.members.length} students`;
      document.getElementById("hero-snap-total").textContent = formatINR(fin.combinedTotal);
      document.getElementById("hero-snap-delivery").textContent =
        fin.itemsSubtotal > 0
          ? `${formatINR(fin.deliveryPerContributor)} (saved ${formatINR(fin.deliverySavedPerPerson)})`
          : "Add items to split";
    }

    // Categories Grid
    const catGrid = document.getElementById("home-categories-grid");
    if (catGrid) {
      catGrid.innerHTML = CATEGORY_HIGHLIGHTS.map(
        (cat) => `
          <button type="button" class="category-tile" data-jump-category="${escapeHtml(cat.name)}">
            <img class="category-tile-img" src="${escapeHtml(cat.image)}" alt="${escapeHtml(cat.name)}" loading="lazy" />
            <div class="category-tile-body">
              <div class="category-tile-title">${escapeHtml(cat.name)}</div>
              <div class="category-tile-meta">${escapeHtml(cat.meta)}</div>
            </div>
          </button>
        `
      ).join("");
    }

    // Featured 3 Deals
    const homeDealsGrid = document.getElementById("home-deals-grid");
    if (homeDealsGrid) {
      homeDealsGrid.innerHTML = CAMPUS_DEALS.slice(0, 3).map(renderDealCardHtml).join("");
    }
  }

  // --------------------------------------------------------------------------
  // RENDER: STUDENT DASHBOARD
  // --------------------------------------------------------------------------

  function renderDashboardView() {
    const metrics = calculateExpenseMetrics();
    const dietLabel =
      state.user.diet === "veg"
        ? "Veg Only"
        : state.user.diet === "non-veg"
        ? "Non-Veg Preferred"
        : "Veg & Non-Veg";

    document.getElementById("dash-student-name").textContent = state.user.name;
    document.getElementById("dash-student-meta").textContent = `${state.user.hostel} • Daily Target ${formatINR(
      metrics.dailyBudget
    )} • ${dietLabel}`;

    document.getElementById("dash-daily-budget").textContent = formatINR(metrics.dailyBudget);
    document.getElementById("dash-today-spent").textContent = `Today's spend: ${formatINR(metrics.dailySpent)}`;
    document.getElementById("dash-monthly-spent").textContent = formatINR(metrics.monthlySpent);
    document.getElementById("dash-monthly-cap").textContent = `Out of ${formatINR(metrics.monthlyBudget)} monthly budget`;

    const remEl = document.getElementById("dash-remaining-budget");
    remEl.textContent = formatINR(metrics.remainingMonthly);
    remEl.classList.toggle("text-green", metrics.remainingMonthly >= 0);

    document.getElementById("dash-budget-status").textContent =
      metrics.remainingMonthly < 0
        ? `Over budget by ${formatINR(Math.abs(metrics.remainingMonthly))}`
        : `${100 - Math.min(metrics.pctUsed, 100)}% budget remaining`;

    // Active Group Orders
    const groupsContainer = document.getElementById("dash-active-groups");
    if (!state.groups.length) {
      groupsContainer.innerHTML = `<p class="panel-sub">No active group orders yet. Start one to pool delivery fees.</p>`;
    } else {
      groupsContainer.innerHTML = state.groups
        .map((grp) => {
          const fin = calculateGroupFinancials(grp);
          return `
            <div class="list-row-card">
              <div class="list-row-main">
                <div class="list-row-title">${escapeHtml(grp.name)} <span class="code-badge">${escapeHtml(grp.code)}</span></div>
                <div class="list-row-sub">${grp.members.length} members • ${escapeHtml(grp.dropPoint)} • ${escapeHtml(grp.status)}</div>
              </div>
              <div class="list-row-right">
                <strong>${formatINR(fin.combinedTotal)}</strong>
                <button type="button" class="btn btn-outline btn-sm" data-open-group="${escapeHtml(grp.code)}">Open</button>
              </div>
            </div>
          `;
        })
        .join("");
    }

    // Recent Orders
    const recentContainer = document.getElementById("dash-recent-orders");
    recentContainer.innerHTML = state.recentOrders
      .slice(0, 5)
      .map(
        (ord) => `
          <div class="list-row-card">
            <div class="list-row-main">
              <div class="list-row-title">${escapeHtml(ord.title)}</div>
              <div class="list-row-sub">${escapeHtml(ord.restaurant)} • ${escapeHtml(ord.dateLabel)}</div>
            </div>
            <div class="list-row-right">
              <div style="text-align:right;">
                <strong>${formatINR(ord.amount)}</strong>
                ${ord.saved > 0 ? `<div class="list-row-sub text-green">Saved ${formatINR(ord.saved)}</div>` : ""}
              </div>
            </div>
          </div>
        `
      )
      .join("");

    // Recommended Meals based on user daily budget & diet
    const recContainer = document.getElementById("dash-recommended-meals");
    const recPool = FOOD_CATALOG.filter((dish) => {
      const budgetFit = dish.price <= metrics.dailyBudget;
      const dietFit = state.user.diet === "all" || dish.diet === state.user.diet;
      return budgetFit && dietFit;
    })
      .sort((a, b) => b.satiety - a.satiety || a.price - b.price)
      .slice(0, 3);

    const finalRecs = recPool.length ? recPool : FOOD_CATALOG.slice(0, 3);
    document.getElementById("dash-rec-sub").textContent = recPool.length
      ? `Matched to your ${formatINR(metrics.dailyBudget)} daily budget`
      : "Top campus value picks";

    recContainer.innerHTML = finalRecs
      .map(
        (dish) => `
          <div class="list-row-card">
            <div class="list-row-main">
              <div class="list-row-title">${escapeHtml(dish.name)}</div>
              <div class="list-row-sub">${escapeHtml(dish.restaurant)} • ${formatINR(dish.price)}</div>
            </div>
            <div class="list-row-right">
              <button type="button" class="btn btn-primary btn-sm" data-add-dish="${escapeHtml(dish.id)}">+ Group</button>
            </div>
          </div>
        `
      )
      .join("");
  }

  // --------------------------------------------------------------------------
  // RENDER: SMART FOOD FINDER (EXPLORE FOOD)
  // --------------------------------------------------------------------------

  function getFilteredDishes() {
    const query = foodFilters.search.trim().toLowerCase();

    let list = FOOD_CATALOG.filter((dish) => {
      if (foodFilters.diet !== "all" && dish.diet !== foodFilters.diet) return false;
      if (foodFilters.category !== "all" && dish.category !== foodFilters.category) return false;
      if (dish.price > foodFilters.maxBudget) return false;

      if (foodFilters.priceRange === "under-100" && dish.price >= 100) return false;
      if (foodFilters.priceRange === "100-150" && (dish.price < 100 || dish.price > 150)) return false;
      if (foodFilters.priceRange === "above-150" && dish.price <= 150) return false;

      if (query) {
        const haystack = `${dish.name} ${dish.restaurant} ${dish.category} ${dish.tags.join(" ")}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    if (foodFilters.sort === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (foodFilters.sort === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }

  function renderExploreView() {
    const activeGroup = getActiveGroup();
    const targetGroupEl = document.getElementById("explore-target-group");
    if (targetGroupEl) {
      targetGroupEl.textContent = activeGroup ? activeGroup.code : "None";
    }

    // Sync filter controls with state
    document.getElementById("food-search-input").value = foodFilters.search;
    document.getElementById("food-category-select").value = foodFilters.category;
    document.getElementById("food-sort-select").value = foodFilters.sort;
    document.getElementById("food-budget-range").value = String(foodFilters.maxBudget);
    document.getElementById("food-budget-output").textContent = formatINR(foodFilters.maxBudget);

    document.querySelectorAll("[data-diet]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.diet === foodFilters.diet);
    });
    document.querySelectorAll("[data-price-range]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.priceRange === foodFilters.priceRange);
    });

    const filtered = getFilteredDishes();
    const grid = document.getElementById("food-catalog-grid");
    const emptyState = document.getElementById("food-empty-state");
    const countLabel = document.getElementById("food-results-count");

    countLabel.textContent = `Showing ${filtered.length} of ${FOOD_CATALOG.length} campus dishes`;

    if (!filtered.length) {
      grid.innerHTML = "";
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;
    grid.innerHTML = filtered
      .map(
        (dish) => `
          <article class="food-card">
            <div class="food-card-media">
              <img
                src="${escapeHtml(dish.image)}"
                alt="${escapeHtml(dish.name)}"
                loading="lazy"
                onerror="this.onerror=null;this.src='assets/hero-thali.jpg';"
              />
            </div>
            <div class="food-card-body">
              <div class="food-card-top">
                <span class="veg-label">
                  <span class="veg-mark ${dish.diet === "veg" ? "veg" : "non-veg"}" aria-hidden="true"></span>
                  ${dish.diet === "veg" ? "Veg" : "Non-Veg"}
                </span>
                <span class="food-category-pill">${escapeHtml(dish.category)}</span>
              </div>
              <h3 class="food-card-title">${escapeHtml(dish.name)}</h3>
              <p class="food-card-restaurant">${escapeHtml(dish.restaurant)} • ${escapeHtml(dish.zone)} (${dish.prepMins} mins)</p>
              <div class="food-card-footer">
                <span class="food-price">${formatINR(dish.price)}</span>
                <button type="button" class="btn btn-primary btn-sm" data-add-dish="${escapeHtml(dish.id)}">
                  Add to Order
                </button>
              </div>
            </div>
          </article>
        `
      )
      .join("");
  }

  // --------------------------------------------------------------------------
  // RENDER: SMART GROUP ORDERING (MAIN FEATURE)
  // --------------------------------------------------------------------------

  function renderGroupOrdersView() {
    const tabsBar = document.getElementById("group-tabs-bar");
    const workspace = document.getElementById("group-workspace");
    const activeGroup = getActiveGroup();

    // Render Group Switcher Tabs
    tabsBar.innerHTML = state.groups
      .map(
        (g) => `
          <button
            type="button"
            class="group-tab-btn ${activeGroup && g.code === activeGroup.code ? "is-active" : ""}"
            data-select-group="${escapeHtml(g.code)}"
          >
            <span>${escapeHtml(g.name)}</span>
            <span class="code-badge">${escapeHtml(g.code)}</span>
          </button>
        `
      )
      .join("");

    if (!activeGroup) {
      workspace.hidden = true;
      return;
    }
    workspace.hidden = false;

    const actingName = getActingMemberName(activeGroup);
    const fin = calculateGroupFinancials(activeGroup);

    // Header
    document.getElementById("active-group-title").textContent = activeGroup.name;
    const statusBadge = document.getElementById("active-group-status");
    statusBadge.textContent = activeGroup.status;
    statusBadge.classList.toggle("is-placed", activeGroup.status === "Placed (Simulated)" || activeGroup.status === "Delivered");

    document.getElementById("active-group-meta").textContent =
      `Drop Point: ${activeGroup.dropPoint} • Host: ${activeGroup.host} • Target: ${activeGroup.targetTime}`;
    document.getElementById("active-group-code").textContent = activeGroup.code;

    // Order Lifecycle Stepper
    const currentIdx = Math.max(0, GROUP_STATUS_STEPS.indexOf(activeGroup.status));
    document.getElementById("order-lifecycle").innerHTML = GROUP_STATUS_STEPS.map((step, idx) => {
      let cls = "lifecycle-step";
      if (idx < currentIdx) cls += " is-done";
      else if (idx === currentIdx) cls += " is-current";
      return `<div class="${cls}">${idx + 1}. ${escapeHtml(step)}</div>`;
    }).join("");

    // Acting As Student Select
    const actingSelect = document.getElementById("acting-member-select");
    actingSelect.innerHTML = activeGroup.members
      .map(
        (m) => `
          <option value="${escapeHtml(m.name)}" ${m.name === actingName ? "selected" : ""}>
            ${escapeHtml(m.name)}${m.isHost ? " (Host)" : ""}
          </option>
        `
      )
      .join("");

    document.getElementById("quick-add-member-name").textContent = actingName;
    document.getElementById("group-member-count").textContent = String(activeGroup.members.length);

    // Quick-Add Dish Dropdown
    const dishSelect = document.getElementById("quick-add-dish-select");
    if (dishSelect && !dishSelect.options.length) {
      dishSelect.innerHTML = FOOD_CATALOG.map(
        (d) => `<option value="${escapeHtml(d.id)}">${escapeHtml(d.name)} — ${formatINR(d.price)} (${d.diet === "veg" ? "Veg" : "Non-Veg"})</option>`
      ).join("");
    }

    const isOrderLocked = activeGroup.status === "Placed (Simulated)" || activeGroup.status === "Delivered";
    document.getElementById("quick-add-submit-btn").disabled = isOrderLocked;

    // Members & Individual Contributions
    const membersList = document.getElementById("group-members-list");
    membersList.innerHTML = fin.memberBreakdowns
      .map((member) => {
        const isActing = member.name === actingName;
        const initials = member.name
          .split(" ")
          .map((p) => p[0])
          .join("")
          .slice(0, 2)
          .toUpperCase();

        const itemsHtml = member.items.length
          ? member.items
              .map(
                (entry) => `
                  <div class="member-item-row">
                    <span>${entry.qty} × ${escapeHtml(entry.dish.name)}</span>
                    <div class="member-item-right">
                      <strong>${formatINR(entry.lineTotal)}</strong>
                      ${
                        isActing && !isOrderLocked
                          ? `<button type="button" class="btn-danger-text" data-remove-item="${escapeHtml(
                              entry.instanceId
                            )}" data-member-name="${escapeHtml(member.name)}">Remove</button>`
                          : `<span class="own-lock-note">${isOrderLocked ? "Locked" : "Own items only"}</span>`
                      }
                    </div>
                  </div>
                `
              )
              .join("")
          : `<div class="member-item-row"><span>No dishes added yet.</span></div>`;

        return `
          <article class="member-card ${isActing ? "is-acting" : ""}">
            <div class="member-card-header">
              <div class="member-identity">
                <span class="member-avatar" aria-hidden="true">${escapeHtml(initials)}</span>
                <strong>${escapeHtml(member.name)}</strong>
                ${member.isHost ? `<span class="tag-subtle">Host</span>` : ""}
                ${isActing ? `<span class="deal-cat-tag">Active View</span>` : ""}
              </div>
              <span class="stat-label">${member.items.length} item(s)</span>
            </div>
            <div class="member-items-list">${itemsHtml}</div>
            <div class="member-share-footer">
              <span>
                Items: ${formatINR(member.subtotal)} • Delivery split: +${formatINR(member.deliveryShare)}
                ${member.discountShare > 0 ? ` • Discount: -${formatINR(member.discountShare)}` : ""}
              </span>
              <span class="member-net-total">Net Share: ${formatINR(member.netPayable)}</span>
            </div>
          </article>
        `;
      })
      .join("");

    // Summary Card
    const summaryRows = document.getElementById("group-summary-rows");
    summaryRows.innerHTML = `
      <div class="summary-row">
        <span>Items Subtotal (${fin.splitCount} ordering)</span>
        <strong>${formatINR(fin.itemsSubtotal)}</strong>
      </div>
      <div class="summary-row">
        <span>Delivery &amp; Packaging Fee (Pooled)</span>
        <strong>${formatINR(fin.totalDeliveryFee)} (${formatINR(fin.deliveryPerContributor)}/person)</strong>
      </div>
      <div class="summary-row">
        <span>${escapeHtml(fin.discountLabel)}</span>
        <strong class="text-green">-${formatINR(fin.discountAmount)}</strong>
      </div>
      <div class="summary-row is-total">
        <span>Combined Group Total</span>
        <span>${formatINR(fin.combinedTotal)}</span>
      </div>
    `;

    const savingsBox = document.getElementById("group-savings-box");
    savingsBox.innerHTML =
      fin.itemsSubtotal > 0
        ? `<strong>Solo vs. Group Fee Split:</strong> A solo order pays ${formatINR(
            BASE_DELIVERY_FEE
          )} in delivery &amp; packaging. Splitting across ${fin.splitCount} member(s) lowers this to <strong>${formatINR(
            fin.deliveryPerContributor
          )}/student</strong> (saving ${formatINR(fin.deliverySavedPerPerson)} per person).`
        : `Add dishes from at least 2 students to see how pooled delivery lowers per-student costs.`;

    const placeBtn = document.getElementById("place-group-order-btn");
    if (activeGroup.status === "Collecting Orders") {
      placeBtn.textContent = "Lock & Place Simulated Order";
      placeBtn.disabled = fin.itemsSubtotal === 0;
    } else if (activeGroup.status === "Locked & Ready") {
      placeBtn.textContent = "Confirm Simulated Order";
      placeBtn.disabled = false;
    } else if (activeGroup.status === "Placed (Simulated)") {
      placeBtn.textContent = "Mark as Delivered (Simulated)";
      placeBtn.disabled = false;
    } else {
      placeBtn.textContent = "Reopen Order for Testing";
      placeBtn.disabled = false;
    }

    const actingBreakdown = fin.memberBreakdowns.find((m) => m.name === actingName);
    const logShareBtn = document.getElementById("log-my-share-btn");
    if (actingBreakdown && actingBreakdown.netPayable > 0) {
      logShareBtn.textContent = `Log ${actingName.split(" ")[0]}'s Share (${formatINR(actingBreakdown.netPayable)}) to Expenses`;
      logShareBtn.disabled = false;
    } else {
      logShareBtn.textContent = "Log My Share to Expense Tracker";
      logShareBtn.disabled = true;
    }
  }

  // --------------------------------------------------------------------------
  // RENDER: CAMPUS DEALS
  // --------------------------------------------------------------------------

  function renderDealCardHtml(deal) {
    const actionLabel =
      deal.actionType === "apply-group" ? `Apply ${deal.code} to Group` : "Browse Eligible Meals";

    return `
      <article class="deal-card">
        <div>
          <div class="deal-top">
            <span class="deal-cat-tag">${escapeHtml(deal.category)}</span>
            <span class="deal-demo-tag">Demo Offer</span>
          </div>
          <h3>${escapeHtml(deal.title)}</h3>
          <p class="deal-desc">${escapeHtml(deal.description)}</p>
        </div>
        <div>
          <div class="deal-meta">
            <span><strong>Partner:</strong> ${escapeHtml(deal.partner)}</span>
            <span><strong>Window:</strong> ${escapeHtml(deal.validity)}</span>
          </div>
          <div class="deal-footer mt-16">
            <span class="code-badge">${escapeHtml(deal.code)}</span>
            <button type="button" class="btn btn-outline btn-sm" data-deal-action="${escapeHtml(deal.id)}">
              ${escapeHtml(actionLabel)}
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderDealsView() {
    document.querySelectorAll("[data-deal-cat]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.dealCat === activeDealCategory);
    });

    const filtered =
      activeDealCategory === "all"
        ? CAMPUS_DEALS
        : CAMPUS_DEALS.filter((d) => d.category === activeDealCategory);

    document.getElementById("deals-catalog-grid").innerHTML = filtered.map(renderDealCardHtml).join("");
  }

  // --------------------------------------------------------------------------
  // RENDER: FOOD EXPENSE TRACKER
  // --------------------------------------------------------------------------

  function renderExpensesView() {
    const metrics = calculateExpenseMetrics();

    document.getElementById("exp-daily-spent").textContent = formatINR(metrics.dailySpent);
    document.getElementById("exp-daily-target-note").textContent = `Daily reference: ${formatINR(metrics.dailyBudget)}`;
    document.getElementById("exp-monthly-spent").textContent = formatINR(metrics.monthlySpent);
    document.getElementById("exp-entry-count").textContent = `${metrics.monthlyCount} meal(s) this month`;

    const remEl = document.getElementById("exp-remaining-budget");
    remEl.textContent = formatINR(metrics.remainingMonthly);
    remEl.classList.toggle("text-green", metrics.remainingMonthly >= 0);

    document.getElementById("exp-budget-pct").textContent = `${metrics.pctUsed}% utilized`;
    document.getElementById("exp-budget-display").textContent = formatINR(metrics.monthlyBudget);
    document.getElementById("exp-progress-label").textContent = `${metrics.pctUsed}% used`;

    const clampedPct = Math.min(100, Math.max(0, metrics.pctUsed));
    const fill = document.getElementById("exp-progress-fill");
    const track = document.getElementById("exp-progress-track");
    fill.style.width = `${clampedPct}%`;
    fill.classList.toggle("is-warn", metrics.pctUsed >= 80 && metrics.pctUsed <= 100);
    fill.classList.toggle("is-over", metrics.pctUsed > 100);
    track.setAttribute("aria-valuenow", String(clampedPct));

    // Sync budget inputs if not actively focused
    const monthlyInput = document.getElementById("monthly-budget-input");
    const dailyInput = document.getElementById("daily-budget-input");
    if (document.activeElement !== monthlyInput) monthlyInput.value = String(state.budget.monthly);
    if (document.activeElement !== dailyInput) dailyInput.value = String(state.budget.daily);

    const dateInput = document.getElementById("expense-date-input");
    if (!dateInput.value) dateInput.value = getIsoDateOffset(0);

    // Filter history
    const filtered = state.expenses
      .filter((e) => activeExpenseFilter === "all" || e.category === activeExpenseFilter)
      .sort((a, b) => String(b.date).localeCompare(String(a.date)));

    const listEl = document.getElementById("expense-history-list");
    const emptyEl = document.getElementById("expense-empty-state");

    if (!filtered.length) {
      listEl.innerHTML = "";
      emptyEl.hidden = false;
      return;
    }

    emptyEl.hidden = true;
    listEl.innerHTML = filtered
      .map(
        (exp) => `
          <div class="expense-row">
            <div class="list-row-main">
              <div class="list-row-title">${escapeHtml(exp.title)}</div>
              <div class="list-row-sub">${escapeHtml(exp.category)} • ${escapeHtml(exp.date)}</div>
            </div>
            <div class="list-row-right">
              <strong>${formatINR(exp.amount)}</strong>
              <button type="button" class="btn-danger-text" data-delete-expense="${escapeHtml(exp.id)}">Delete</button>
            </div>
          </div>
        `
      )
      .join("");
  }

  // --------------------------------------------------------------------------
  // RENDER: RULE-BASED AI FOOD ASSISTANT
  // --------------------------------------------------------------------------

  function runRuleBasedRecommendations(budget, diet, goal, mealTime) {
    const candidates = FOOD_CATALOG.filter((dish) => diet === "all" || dish.diet === diet);

    const scored = candidates.map((dish) => {
      let score = 50;
      const reasons = [];

      // 1. Budget rule
      if (dish.price <= budget) {
        const leftover = budget - dish.price;
        score += 30;
        if (leftover >= 25) {
          reasons.push(`Fits comfortably inside your ${formatINR(budget)} budget with ${formatINR(leftover)} remaining.`);
        } else {
          reasons.push(`Matches your ${formatINR(budget)} budget target at ${formatINR(dish.price)}.`);
        }
      } else {
        const over = dish.price - budget;
        score -= over * 1.4;
        reasons.push(`Slightly above your ${formatINR(budget)} target by ${formatINR(over)} (worth considering if split in a group).`);
      }

      // 2. Goal rule
      if (goal === "filling" && dish.satiety >= 4) {
        score += 18;
        reasons.push("High satiety score for a full, satisfying campus meal.");
      } else if (goal === "quick" && dish.prepMins <= 16) {
        score += 18;
        reasons.push(`Quick ${dish.prepMins}-minute prep time for tight class breaks.`);
      } else if (goal === "protein" && dish.proteinRich) {
        score += 20;
        reasons.push("Contains protein-rich ingredients (paneer, rajma, egg, or chicken).");
      } else if (goal === "group" && dish.groupFriendly) {
        score += 18;
        reasons.push("Packs cleanly and pairs well with pooled hostel group orders.");
      }

      // 3. Meal time rule
      if (dish.mealTimes.includes(mealTime)) {
        score += 10;
        reasons.push(`Well-suited for ${mealTime === "latenight" ? "late-night study" : mealTime} ordering.`);
      }

      // 4. Dietary confirmation
      if (diet !== "all") {
        reasons.push(`Matches your ${diet === "veg" ? "vegetarian" : "non-vegetarian"} preference.`);
      }

      return { dish, score: Math.max(10, Math.min(99, Math.round(score))), reasons };
    });

    return scored.sort((a, b) => b.score - a.score).slice(0, 3);
  }

  function renderAssistantView() {
    const budget = Number(document.getElementById("assistant-budget-input").value) || 130;
    const goal = document.getElementById("assistant-goal-select").value;
    const mealTime = document.getElementById("assistant-time-select").value;

    document.querySelectorAll("[data-assistant-diet]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.assistantDiet === assistantDiet);
    });

    const dietText = assistantDiet === "all" ? "Any Diet" : assistantDiet === "veg" ? "Veg Only" : "Non-Veg";
    document.getElementById("assistant-summary-tag").textContent = `Budget ${formatINR(budget)} • ${dietText}`;

    const recs = runRuleBasedRecommendations(budget, assistantDiet, goal, mealTime);
    const list = document.getElementById("assistant-results-list");

    list.innerHTML = recs
      .map(
        ({ dish, score, reasons }) => `
          <article class="assistant-rec-card">
            <img
              class="assistant-rec-img"
              src="${escapeHtml(dish.image)}"
              alt="${escapeHtml(dish.name)}"
              onerror="this.onerror=null;this.src='assets/hero-thali.jpg';"
            />
            <div>
              <div class="assistant-rec-header">
                <div>
                  <h3>${escapeHtml(dish.name)}</h3>
                  <p class="food-card-restaurant">${escapeHtml(dish.restaurant)} • ${formatINR(dish.price)}</p>
                </div>
                <span class="deal-cat-tag">${score}% Match</span>
              </div>
              <ul class="assistant-reasons">
                ${reasons.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}
              </ul>
              <div class="assistant-rec-actions">
                <button type="button" class="btn btn-primary btn-sm" data-add-dish="${escapeHtml(dish.id)}">
                  Add to Active Group
                </button>
                <button type="button" class="btn btn-outline btn-sm" data-quick-expense="${escapeHtml(dish.id)}">
                  Log Solo Expense (${formatINR(dish.price)})
                </button>
              </div>
            </div>
          </article>
        `
      )
      .join("");
  }

  // --------------------------------------------------------------------------
  // MUTATIONS & ACTIONS
  // --------------------------------------------------------------------------

  function addDishToActiveGroup(dishId, qty = 1) {
    const dish = getDishById(dishId);
    const group = getActiveGroup();
    if (!dish || !group) return;

    if (group.status === "Placed (Simulated)" || group.status === "Delivered") {
      showToast(`Group ${group.code} is already ${group.status}. Create or switch to an open group.`);
      return;
    }

    const memberName = getActingMemberName(group);
    let member = group.members.find((m) => m.name === memberName);
    if (!member) {
      member = { name: memberName, isHost: false, items: [] };
      group.members.push(member);
    }

    member.items.push({
      instanceId: `item-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      dishId: dish.id,
      qty: Math.max(1, Math.min(5, Number(qty) || 1)),
    });

    saveState();
    renderHeaderMeta();
    if (currentView === "group-orders") renderGroupOrdersView();
    if (currentView === "home") renderHomeView();
    showToast(`Added ${qty} × ${dish.name} to ${group.code} as ${memberName}.`);
  }

  function removeOwnItemFromGroup(instanceId, memberName) {
    const group = getActiveGroup();
    if (!group) return;

    const actingName = getActingMemberName(group);
    if (memberName !== actingName) {
      showToast("Members can only remove their own items.");
      return;
    }

    const member = group.members.find((m) => m.name === actingName);
    if (!member) return;

    member.items = member.items.filter((it) => it.instanceId !== instanceId);
    saveState();
    renderGroupOrdersView();
    renderHeaderMeta();
    showToast("Item removed from your group basket.");
  }

  function generateGroupCode() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let code = "CB";
    for (let i = 0; i < 4; i += 1) {
      code += chars[Math.floor(Math.random() * chars.length)];
    }
    return state.groups.some((g) => g.code === code) ? generateGroupCode() : code;
  }

  function openLoginModal() {
    const modal = document.getElementById("login-modal");
    const presetContainer = document.getElementById("preset-profiles-list");

    presetContainer.innerHTML = PRESET_PROFILES.map(
      (p, idx) => `
        <button
          type="button"
          class="preset-profile-btn ${state.user.name === p.name ? "is-active" : ""}"
          data-preset-idx="${idx}"
        >
          <strong>${escapeHtml(p.name)}</strong>
          <span>${escapeHtml(p.hostel)}</span>
          <span>₹${p.dailyBudget}/day</span>
        </button>
      `
    ).join("");

    document.getElementById("login-form-error").hidden = true;
    modal.hidden = false;
  }

  function closeLoginModal() {
    document.getElementById("login-modal").hidden = true;
  }

  // --------------------------------------------------------------------------
  // EVENT WIRING
  // --------------------------------------------------------------------------

  function initEventListeners() {
    // Global click delegation for dynamic & static elements
    document.addEventListener("click", (event) => {
      const navTrigger = event.target.closest("[data-nav]");
      if (navTrigger) {
        event.preventDefault();
        navigateTo(navTrigger.dataset.nav);
        return;
      }

      const catTile = event.target.closest("[data-jump-category]");
      if (catTile) {
        foodFilters.category = catTile.dataset.jumpCategory;
        navigateTo("explore");
        return;
      }

      const openGroupBtn = event.target.closest("[data-open-group]");
      if (openGroupBtn) {
        state.activeGroupCode = openGroupBtn.dataset.openGroup;
        saveState();
        navigateTo("group-orders");
        return;
      }

      const selectGroupTab = event.target.closest("[data-select-group]");
      if (selectGroupTab) {
        state.activeGroupCode = selectGroupTab.dataset.selectGroup;
        saveState();
        renderGroupOrdersView();
        renderHeaderMeta();
        return;
      }

      const addDishBtn = event.target.closest("[data-add-dish]");
      if (addDishBtn) {
        addDishToActiveGroup(addDishBtn.dataset.addDish, 1);
        return;
      }

      const removeItemBtn = event.target.closest("[data-remove-item]");
      if (removeItemBtn) {
        removeOwnItemFromGroup(
          removeItemBtn.dataset.removeItem,
          removeItemBtn.dataset.memberName
        );
        return;
      }

      const sampleCodeChip = event.target.closest("[data-sample-code]");
      if (sampleCodeChip) {
        document.getElementById("join-group-code").value = sampleCodeChip.dataset.sampleCode;
        return;
      }

      const dealBtn = event.target.closest("[data-deal-action]");
      if (dealBtn) {
        const deal = CAMPUS_DEALS.find((d) => d.id === dealBtn.dataset.dealAction);
        if (!deal) return;

        if (deal.actionType === "apply-group") {
          const group = getActiveGroup();
          if (group) {
            group.appliedDealCode = deal.code;
            saveState();
            showToast(`Applied ${deal.code} to ${group.code}!`);
            navigateTo("group-orders");
          }
        } else {
          foodFilters.category = deal.targetCategory || "all";
          foodFilters.maxBudget = deal.targetBudget || 250;
          navigateTo("explore");
        }
        return;
      }

      const dealCatBtn = event.target.closest("[data-deal-cat]");
      if (dealCatBtn) {
        activeDealCategory = dealCatBtn.dataset.dealCat;
        renderDealsView();
        return;
      }

      const deleteExpBtn = event.target.closest("[data-delete-expense]");
      if (deleteExpBtn) {
        const id = deleteExpBtn.dataset.deleteExpense;
        state.expenses = state.expenses.filter((e) => e.id !== id);
        saveState();
        renderExpensesView();
        showToast("Expense entry deleted.");
        return;
      }

      const quickExpBtn = event.target.closest("[data-quick-expense]");
      if (quickExpBtn) {
        const dish = getDishById(quickExpBtn.dataset.quickExpense);
        if (!dish) return;
        state.expenses.unshift({
          id: `exp-${Date.now()}`,
          title: `${dish.name} (Solo Pick)`,
          amount: dish.price,
          category: "Solo Delivery",
          date: getIsoDateOffset(0),
        });
        saveState();
        showToast(`Logged ${dish.name} (${formatINR(dish.price)}) to Expenses.`);
        return;
      }

      const dietBtn = event.target.closest("[data-diet]");
      if (dietBtn) {
        foodFilters.diet = dietBtn.dataset.diet;
        renderExploreView();
        return;
      }

      const priceRangeBtn = event.target.closest("[data-price-range]");
      if (priceRangeBtn) {
        foodFilters.priceRange = priceRangeBtn.dataset.priceRange;
        renderExploreView();
        return;
      }

      const assistantDietBtn = event.target.closest("[data-assistant-diet]");
      if (assistantDietBtn) {
        assistantDiet = assistantDietBtn.dataset.assistantDiet;
        renderAssistantView();
        return;
      }

      const budgetChip = event.target.closest("[data-assistant-budget]");
      if (budgetChip) {
        document.getElementById("assistant-budget-input").value = budgetChip.dataset.assistantBudget;
        renderAssistantView();
        return;
      }

      const presetBtn = event.target.closest("[data-preset-idx]");
      if (presetBtn) {
        const profile = PRESET_PROFILES[Number(presetBtn.dataset.presetIdx)];
        if (!profile) return;
        state.user = { ...profile };
        state.budget.daily = profile.dailyBudget;
        state.budget.monthly = profile.monthlyBudget;
        saveState();
        closeLoginModal();
        renderActiveView();
        showToast(`Signed in as ${profile.name}`);
      }
    });

    // Mobile drawer toggle
    document.getElementById("mobile-menu-toggle").addEventListener("click", () => {
      const drawer = document.getElementById("mobile-drawer");
      const toggle = document.getElementById("mobile-menu-toggle");
      const nextHidden = !drawer.hidden;
      drawer.hidden = nextHidden;
      toggle.setAttribute("aria-expanded", String(!nextHidden));
    });

    // Login modal controls
    document.getElementById("login-trigger-btn").addEventListener("click", openLoginModal);
    document.getElementById("dash-switch-user-btn").addEventListener("click", openLoginModal);
    document.getElementById("close-login-modal-btn").addEventListener("click", closeLoginModal);
    document.getElementById("login-modal").addEventListener("click", (e) => {
      if (e.target.id === "login-modal") closeLoginModal();
    });

    document.getElementById("custom-login-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("login-name-input").value.trim();
      const hostel = document.getElementById("login-hostel-input").value.trim();
      const daily = Number(document.getElementById("login-daily-budget").value);
      const diet = document.getElementById("login-diet-select").value;
      const errEl = document.getElementById("login-form-error");

      if (!name || !hostel || !Number.isFinite(daily) || daily < 60) {
        errEl.textContent = "Please enter your name, hostel/zone, and a daily budget of at least ₹60.";
        errEl.hidden = false;
        return;
      }

      errEl.hidden = true;
      state.user = { name, hostel, dailyBudget: daily, monthlyBudget: daily * 25, diet };
      state.budget.daily = daily;
      saveState();
      closeLoginModal();
      renderActiveView();
      showToast(`Welcome, ${name}!`);
    });

    // Smart Food Finder controls
    document.getElementById("food-search-input").addEventListener("input", (e) => {
      foodFilters.search = e.target.value;
      renderExploreView();
    });
    document.getElementById("food-category-select").addEventListener("change", (e) => {
      foodFilters.category = e.target.value;
      renderExploreView();
    });
    document.getElementById("food-sort-select").addEventListener("change", (e) => {
      foodFilters.sort = e.target.value;
      renderExploreView();
    });
    document.getElementById("food-budget-range").addEventListener("input", (e) => {
      foodFilters.maxBudget = Number(e.target.value);
      renderExploreView();
    });

    function resetFoodFilters() {
      foodFilters.search = "";
      foodFilters.category = "all";
      foodFilters.sort = "recommended";
      foodFilters.diet = "all";
      foodFilters.priceRange = "all";
      foodFilters.maxBudget = 250;
      renderExploreView();
    }

    document.getElementById("reset-food-filters-btn").addEventListener("click", resetFoodFilters);
    document.getElementById("empty-reset-filters-btn").addEventListener("click", resetFoodFilters);

    // Group Ordering: Create Group
    document.getElementById("create-group-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("create-group-name").value.trim();
      const host = document.getElementById("create-group-host").value.trim();
      const dropPoint = document.getElementById("create-group-drop").value;
      const targetTime = document.getElementById("create-group-time").value;
      const errEl = document.getElementById("create-group-error");

      if (!name || !host) {
        errEl.textContent = "Please provide both a Group Order Name and Host Name.";
        errEl.hidden = false;
        return;
      }

      errEl.hidden = true;
      const code = generateGroupCode();
      const newGroup = {
        code,
        name,
        dropPoint,
        host,
        targetTime,
        status: "Collecting Orders",
        appliedDealCode: null,
        members: [{ name: host, isHost: true, items: [] }],
      };

      state.groups.unshift(newGroup);
      state.activeGroupCode = code;
      state.actingMemberByGroup[code] = host;
      saveState();

      e.target.reset();
      renderGroupOrdersView();
      renderHeaderMeta();
      showToast(`Created group "${name}" with invite code ${code}!`);
    });

    // Group Ordering: Join Existing Group
    document.getElementById("join-group-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const rawCode = document.getElementById("join-group-code").value.trim().toUpperCase();
      const studentName = document.getElementById("join-student-name").value.trim();
      const errEl = document.getElementById("join-group-error");

      if (!rawCode || !studentName) {
        errEl.textContent = "Enter both an invitation code and your student name.";
        errEl.hidden = false;
        return;
      }

      const targetGroup = state.groups.find((g) => g.code.toUpperCase() === rawCode);
      if (!targetGroup) {
        errEl.textContent = `No group found with code "${rawCode}". Try HOSTEL4 or LIB202.`;
        errEl.hidden = false;
        return;
      }

      errEl.hidden = true;
      const existing = targetGroup.members.find(
        (m) => m.name.toLowerCase() === studentName.toLowerCase()
      );
      const resolvedName = existing ? existing.name : studentName;
      if (!existing) {
        targetGroup.members.push({ name: resolvedName, isHost: false, items: [] });
      }

      state.activeGroupCode = targetGroup.code;
      state.actingMemberByGroup[targetGroup.code] = resolvedName;
      saveState();

      e.target.reset();
      renderGroupOrdersView();
      renderHeaderMeta();
      showToast(`Joined ${targetGroup.name} as ${resolvedName}!`);
    });

    // Group Ordering: Acting member select
    document.getElementById("acting-member-select").addEventListener("change", (e) => {
      const group = getActiveGroup();
      if (!group) return;
      state.actingMemberByGroup[group.code] = e.target.value;
      saveState();
      renderGroupOrdersView();
    });

    // Group Ordering: Quick Add Form
    document.getElementById("group-quick-add-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const dishId = document.getElementById("quick-add-dish-select").value;
      const qty = Number(document.getElementById("quick-add-qty").value) || 1;
      addDishToActiveGroup(dishId, qty);
      document.getElementById("quick-add-qty").value = "1";
    });

    // Group Ordering: Copy Invite Code
    document.getElementById("copy-group-code-btn").addEventListener("click", () => {
      const group = getActiveGroup();
      if (!group) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(group.code).catch(() => {});
      }
      showToast(`Invite code ${group.code} copied!`);
    });

    // Group Ordering: Order Status / Place Order
    document.getElementById("place-group-order-btn").addEventListener("click", () => {
      const group = getActiveGroup();
      if (!group) return;
      const feedback = document.getElementById("group-action-feedback");

      if (group.status === "Collecting Orders") {
        group.status = "Locked & Ready";
        feedback.textContent = "Basket locked! Click again to confirm simulated placement.";
      } else if (group.status === "Locked & Ready") {
        group.status = "Placed (Simulated)";
        const fin = calculateGroupFinancials(group);
        state.recentOrders.unshift({
          id: `ord-${Date.now()}`,
          title: `${group.name} (${group.members.length} members)`,
          restaurant: `${group.dropPoint} • Pooled Drop`,
          amount: fin.combinedTotal,
          saved: fin.deliverySavedPerPerson * fin.splitCount + fin.discountAmount,
          dateLabel: "Just now (Simulated)",
          type: "Group Order",
        });
        feedback.textContent = `Simulated order placed! Total ${formatINR(fin.combinedTotal)} split across ${fin.splitCount} students.`;
        showToast(`Order ${group.code} placed (simulated)!`);
      } else if (group.status === "Placed (Simulated)") {
        group.status = "Delivered";
        feedback.textContent = `Order marked delivered at ${group.dropPoint}.`;
      } else {
        group.status = "Collecting Orders";
        feedback.textContent = "Group reopened for demo testing.";
      }

      saveState();
      renderGroupOrdersView();
    });

    // Group Ordering: Log Acting Member's Share to Expense Tracker
    document.getElementById("log-my-share-btn").addEventListener("click", () => {
      const group = getActiveGroup();
      if (!group) return;
      const actingName = getActingMemberName(group);
      const fin = calculateGroupFinancials(group);
      const breakdown = fin.memberBreakdowns.find((m) => m.name === actingName);

      if (!breakdown || breakdown.netPayable <= 0) {
        showToast("Add at least one item before logging your share.");
        return;
      }

      state.expenses.unshift({
        id: `exp-${Date.now()}`,
        title: `${group.name} Share (${actingName.split(" ")[0]})`,
        amount: breakdown.netPayable,
        category: "Group Order",
        date: getIsoDateOffset(0),
      });
      saveState();
      document.getElementById("group-action-feedback").textContent = `Logged ${formatINR(
        breakdown.netPayable
      )} to your Food Expense Tracker.`;
      showToast(`Logged ${formatINR(breakdown.netPayable)} to Expense Tracker!`);
    });

    // Judge Demo Toolbar
    document.getElementById("demo-load-hostel-btn").addEventListener("click", () => {
      const defaults = buildDefaultGroups();
      const hostelDefault = defaults[0];
      const existingIdx = state.groups.findIndex((g) => g.code === "HOSTEL4");
      if (existingIdx >= 0) {
        state.groups[existingIdx] = hostelDefault;
      } else {
        state.groups.unshift(hostelDefault);
      }
      state.activeGroupCode = "HOSTEL4";
      state.actingMemberByGroup.HOSTEL4 = "Aarav Sharma";
      saveState();
      renderGroupOrdersView();
      renderHeaderMeta();
      showToast("Loaded demo group HOSTEL4 with 4 hostelmates.");
    });

    document.getElementById("demo-simulate-friend-btn").addEventListener("click", () => {
      const group = getActiveGroup();
      if (!group) return;
      if (group.status === "Placed (Simulated)" || group.status === "Delivered") {
        group.status = "Collecting Orders";
      }

      const nextFriend = SIMULATED_FRIENDS.find(
        (f) => !group.members.some((m) => m.name === f.name)
      );

      if (!nextFriend) {
        const extraNum = group.members.length + 1;
        const dish = FOOD_CATALOG[extraNum % FOOD_CATALOG.length];
        group.members.push({
          name: `Student ${extraNum}`,
          isHost: false,
          items: [{ instanceId: `sim-${Date.now()}`, dishId: dish.id, qty: 1 }],
        });
        saveState();
        renderGroupOrdersView();
        renderHeaderMeta();
        showToast(`Simulated Student ${extraNum} joining with ${dish.name}!`);
        return;
      }

      const dish = getDishById(nextFriend.dishId);
      group.members.push({
        name: nextFriend.name,
        isHost: false,
        items: [{ instanceId: `sim-${Date.now()}`, dishId: dish.id, qty: 1 }],
      });
      saveState();
      renderGroupOrdersView();
      renderHeaderMeta();
      showToast(`${nextFriend.name} joined ${group.code} with ${dish.name}!`);
    });

    document.getElementById("demo-reset-groups-btn").addEventListener("click", () => {
      state.groups = buildDefaultGroups();
      state.activeGroupCode = "HOSTEL4";
      state.actingMemberByGroup = { HOSTEL4: "Aarav Sharma", LIB202: "Priya Nair" };
      saveState();
      renderGroupOrdersView();
      renderHeaderMeta();
      showToast("Demo groups reset to initial state.");
    });

    // Expense Tracker: Set Budget
    document.getElementById("set-budget-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const monthly = Number(document.getElementById("monthly-budget-input").value);
      const daily = Number(document.getElementById("daily-budget-input").value);
      const errEl = document.getElementById("budget-form-error");

      if (!Number.isFinite(monthly) || monthly < 500 || !Number.isFinite(daily) || daily < 50) {
        errEl.textContent = "Monthly budget must be at least ₹500 and daily target at least ₹50.";
        errEl.hidden = false;
        return;
      }

      errEl.hidden = true;
      state.budget.monthly = monthly;
      state.budget.daily = daily;
      state.user.dailyBudget = daily;
      state.user.monthlyBudget = monthly;
      saveState();
      renderExpensesView();
      renderHeaderMeta();
      showToast("Monthly & daily budgets updated!");
    });

    // Expense Tracker: Add Expense
    document.getElementById("add-expense-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const title = document.getElementById("expense-title-input").value.trim();
      const amount = Number(document.getElementById("expense-amount-input").value);
      const category = document.getElementById("expense-category-select").value;
      const date = document.getElementById("expense-date-input").value;
      const errEl = document.getElementById("expense-form-error");

      if (!title || !Number.isFinite(amount) || amount <= 0 || !date) {
        errEl.textContent = "Enter a meal description, a valid INR amount greater than 0, and a date.";
        errEl.hidden = false;
        return;
      }

      errEl.hidden = true;
      state.expenses.unshift({
        id: `exp-${Date.now()}`,
        title,
        amount: Math.round(amount),
        category,
        date,
      });
      saveState();

      document.getElementById("expense-title-input").value = "";
      document.getElementById("expense-amount-input").value = "";
      renderExpensesView();
      showToast(`Added ${formatINR(amount)} expense.`);
    });

    document.getElementById("expense-filter-select").addEventListener("change", (e) => {
      activeExpenseFilter = e.target.value;
      renderExpensesView();
    });

    // Assistant Form
    document.getElementById("assistant-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const budget = Number(document.getElementById("assistant-budget-input").value);
      const errEl = document.getElementById("assistant-error");
      if (!Number.isFinite(budget) || budget < 50) {
        errEl.textContent = "Please enter a meal budget of at least ₹50.";
        errEl.hidden = false;
        return;
      }
      errEl.hidden = true;
      renderAssistantView();
    });

    // Reset all prototype data from footer
    document.getElementById("footer-reset-all-btn").addEventListener("click", () => {
      state = buildDefaultState();
      saveState();
      renderActiveView();
      showToast("All prototype data restored to defaults.");
    });

    // Hash routing support
    window.addEventListener("hashchange", () => {
      const hashView = window.location.hash.replace("#", "");
      if (VALID_VIEWS.has(hashView) && hashView !== currentView) {
        navigateTo(hashView, false);
      }
    });
  }

  // --------------------------------------------------------------------------
  // INITIALIZE APPLICATION
  // --------------------------------------------------------------------------

  document.addEventListener("DOMContentLoaded", () => {
    initEventListeners();
    const initialHash = window.location.hash.replace("#", "");
    const initialView = VALID_VIEWS.has(initialHash) ? initialHash : "home";
    navigateTo(initialView, false);
  });
})();
