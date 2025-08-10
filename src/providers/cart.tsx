import React, { useEffect, useMemo, useState } from "react";
//@ts-ignore
import { useSelector, useDispatch } from "react-redux";
import { useDeviceType } from "../../customHooks";
import { capitalizeString } from "../../shared/utils";
import { EXPRESS_SLOT, RED_CART_ERROR_MESSAGES, RED_RAZORPAY } from "../../shared/variables";
import { selectUserDetails } from "../slice/LoginPageSlice";
import { razorKeyNumber, PrefixApi } from "../slice/PrefixApi";
import { setVIP_Status, setVIP_Discount, setVIP_DiscountType, getVIP, selectMembers, selectSelectedAddress } from "../slice/userSlice";
import { CartItem, Coupon, InitialCartInfo, Member, MemberToPackageIds, Offer, Package, Slot, Subscription, SubscriptionInCart, UserInfo, CouponValidateRes, EditBookingData, EditBookingAddress, EditBookingSlot } from "./cart.dto";
import { Booking, Package as BookingPackage, AdditionalMembers } from "./types";
import { fetcher } from "./cart.utils";
// import moment from "moment";
// import { useRouter } from "next/router";

let cartAbortcontroller: AbortController | null = null;
// let dataLayer: any = {}
// let Moengage: any = {}

export interface CartProviderData {
  cart: CartItem[];
  membersToPackageIds: MemberToPackageIds[];
  sortedMembersToPackageIds: MemberToPackageIds[];
  cartInfo: InitialCartInfo;
  uniqueMappedMembersIds: number[];
  collectionDate: string;
  collectionSlot: Slot | null;
  availableSlots: Slot[];
  slotLoading: boolean;
  userInfo: UserInfo;
  subscriptionInCart: SubscriptionInCart;
  couponsData: Coupon[];
  offer: Offer;
  bookingInitiated: boolean;
  loading: boolean;
  error: boolean;
  errorMessage: string | null;
  upgradePackage: Package | null;
  addOnPackage: any[];
  isHardCopyAdded: boolean;
  editBookingData: EditBookingData | null;
  freePackageBookingData:null,
  campaignCoupon:null,
  diagnosticCharge:Number,
  setCart?: React.Dispatch<React.SetStateAction<CartItem[]>>;
  addPackageToCart?: (packData: Package) => void;
  addPackagesToMember?: (productIds: number[], packages: Package[], memberId: number) => Promise<any>;
  removePackagesFromMember?: (productIds: number[], memberId: number) => Promise<any>;
  isExpressSlot?: (slot: Slot) => boolean;
  addRemoveSubscription?: (subscription: Subscription | null, status: boolean) => void;
  removePackageFromCart?: (productId: number, packageId: number, cartItem: CartItem ) => void;
  addMembersToPackage?: (productId: number, members: number[], pack: Package) => void;
  setSortedMembersToPackageIds?: (membersToPackageIds : MemberToPackageIds[]) => void;
  removeMemberFromPackage?: (productId: number, memberId: number) => void;
  deleteCart?: () => void;
  setCollectionDate?: React.Dispatch<React.SetStateAction<string>>;
  setCollectionSlot?: React.Dispatch<React.SetStateAction<null | Slot>>;
  fetchCoupons?: (couponCode: string) => void;
  fetchUserInfo?: () => void;
  isCouponApplicable?: (coupon: Coupon) => boolean;
  isCouponValid?: (couponCode: string) => Promise<CouponValidateRes>;
  applyCoupon?: (coupon: Coupon | null, couponValidated: boolean) => void;
  applyGiftCard?: (giftcard: string) => void;
  applyRedCash?: (status: boolean) => void;
  applyMemberDiscount?: (status: boolean) => void;
  applyReferral?: (status: boolean) => void;
  deemAsVIP?: () => boolean;
  setError?: React.Dispatch<React.SetStateAction<boolean>>;
  setErrorMessage?: React.Dispatch<React.SetStateAction<string | null>>;
  validateDataForBooking?: () => boolean;
  resetCart?: (isCartEmpty: boolean) => void;
  createBooking?: () => any;
  razorpayPayment?: (bookingData: any, invokedBy: string) => Promise<any>;
  setUpgradePackage?: React.Dispatch<React.SetStateAction<null | Package>>;
  setAddOnPackage?: React.Dispatch<React.SetStateAction<any>>;
  addPackagesToCart?: (packIds: number[]) => void;
  addRemoveHardCopy?: (status: boolean) => void
  initializeCart?: (bookingDetails: Booking | null) => void
  setEditBookingData?: React.Dispatch<React.SetStateAction<EditBookingData | null>>;
  setFreePackageBookingData?: React.Dispatch<React.SetStateAction<null>>;
  setCampaignCoupon?: React.Dispatch<React.SetStateAction<null>>;
  setDiagnosticCharge?: React.Dispatch<React.SetStateAction<null>>;
}

export interface CartProviderProps {
  children?: React.ReactNode;
}

const initialCartInfo: InitialCartInfo = {
  referral: {
    applied: false,
    amount: 0,
  },
  redcash: {
    applied: false,
    amount: 0
  },
  coupon: {
    applied: false,
    amount: 0,
    redcash: 0,
    coupon: null,
    error: null,
  },
  giftcard: {
    applied: false,
    amount: 0,
    giftcard: null,
    error: null
  },
  memberShipDiscount:{
    applied:true,
    amount: 0
  },
  items: 0,
  packagePrice: 0,
  offerPrice: 0,
  totalPrice: 0,
  phleboCost: 0,
  discountedPrice: 0,
  vipDiscount: 0,
  vipPhleboCostDiscount: 0,
  subscriptionAmount: 0,
  hardCopyAdded: false
};

const initializeUserInfo: UserInfo = {
  referral: {
    loaded: false,
  },
  redcash: {
    loaded: false,
  }
}

const initializeOffer: Offer = {
  type: null,
  coupon: null,
  redcash: false,
  referral: false,
  giftcard: null,
  memberDiscount:true
}

const initializeSubscriptionInCart = {
  status: false,
  subscription: null,
}

const CartContext = React.createContext<CartProviderData>({
  cart: [],
  membersToPackageIds: [],
  sortedMembersToPackageIds: [],
  cartInfo: initialCartInfo,
  uniqueMappedMembersIds: [],
  collectionDate: "",
  collectionSlot: null,
  availableSlots: [],
  slotLoading: false,
  userInfo: initializeUserInfo,
  subscriptionInCart: initializeSubscriptionInCart,
  couponsData: [],
  offer: initializeOffer,
  bookingInitiated: false,
  loading: false,
  error: false,
  errorMessage: null,
  upgradePackage: null,
  addOnPackage: null,
  isHardCopyAdded: false,
  editBookingData: null,
  freePackageBookingData:null,
  campaignCoupon:null,
  diagnosticCharge:0
});

export const CartProvider = ({ children }: CartProviderProps) => {
  const dispatch = useDispatch();

  const [cart, setCart] = useState<CartItem[]>([]);
  const cartByPackage = useMemo(() => {
    const cartByPackage: { [key: string]: CartItem } = {};
    cart.forEach((item) => {
      cartByPackage[item.product?.package?.id] = item;
    });
    return cartByPackage;
  }, [cart]);
  const [membersToPackageIds, setMembersToPackageIds] = useState<MemberToPackageIds[]>([])  //no need to store it in a state
  const [sortedMembersToPackageIds, setSortedMembersToPackageIds] = useState<MemberToPackageIds[]>([])
  const [uniqueMappedMembersIds, setUniqueMappedMembersIds] = useState<number[]>([]);
  const members = useSelector(selectMembers);
  const useProfile = useSelector((state: any) => state.loginPageSlice.useProfile);
  const selectedAddress = useSelector(selectSelectedAddress);
  const deviceType = useDeviceType()
  const [collectionDate, setCollectionDate] = useState<string>("");
  const [collectionSlot, setCollectionSlot] = useState<Slot | null>(null);
  const [availableSlots, setAvailableSlots] = useState<Slot[]>([]);
  const [slotLoading, setSlotLoading] = useState<boolean>(false);
  const { user } = useSelector(selectUserDetails);
  const token = user?.token || ((typeof window) !== 'undefined' && JSON.parse(window.localStorage.getItem("user") || "{}")?.token);
  const VIP = useSelector(getVIP);
  const [oldToken, setOldToken] = useState(token);
  const [bookingInitiated, setBookingInitiated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const { citySelect: city, initialized: dataInitialized } = useSelector((state: any) => state.city);
  const [offer, setOffer] = useState<Offer>(initializeOffer);
  const [isHardCopyAdded, setIsHardCopyAdded] = useState<boolean>(false)

  const [couponsData, setCouponsData] = useState<Coupon[]>([])
  const [subscriptionInCart, setSubscriptionInCart] = useState<SubscriptionInCart>(initializeSubscriptionInCart)
  const [cartInfo, setCartInfo] = useState<InitialCartInfo>(initialCartInfo);
  const [upgradePackage, setUpgradePackage] = useState<Package | null>(null);
  const [addOnPackage, setAddOnPackage] = useState<any[] | null>([]);
  const [userInfo, setUserInfo] = useState<UserInfo>(initializeUserInfo);
  const [editBookingData, setEditBookingData] = useState<null | EditBookingData>(null)
  const [freePackageBookingData, setFreePackageBookingData] = useState(null)
  const [campaignCoupon, setCampaignCoupon] = useState(null);
  const [diagnosticCharge, setDiagnosticCharge] = useState(null);
  // const router = useRouter();

  const mapMembersToPackages = () => {
    let idx: number = 0;
    let membersIdToIdx: { [key: number]: number } = {};
    let membersToPackageIdsArr: MemberToPackageIds[] = [];

    const getAge = (dob: string) => {
      let currDate = new Date();
      let birthDate = new Date(dob);
      let age = currDate.getFullYear() - birthDate.getFullYear();
      let m = currDate.getMonth() - birthDate.getMonth();
      if (m < 0 || (m === 0 && currDate.getDate() < birthDate.getDate())) {
        age--;
      }
      return age;
    };

    const getIdx = (id: number) => {
      if (membersIdToIdx[id] !== undefined) {
        return membersIdToIdx[id];
      } else {
        membersIdToIdx[id] = idx;
        idx++;
        return idx - 1;
      }
    };

    cart && cart?.map((item: CartItem) => {
      item?.members?.map((member: Member) => {
        let tmpIdx = getIdx(member.id);
        if (membersToPackageIdsArr.length !== tmpIdx) {
          membersToPackageIdsArr[tmpIdx]?.packages.push(item.product.package.id);
        } else {
          let newMemberObj: MemberToPackageIds = {
            id: member.id,
            customerid: member.id,
            collection_slot: collectionSlot?.id,
            customer_name: capitalizeString(member?.first_name) ?? "",
            designation: member?.designation ?? "",
            first_name: member?.first_name ?? "",     //can be removed
            customer_gender: member.customer_gender?.toLowerCase() ?? "",
            packages: [item.product.package.id],
            customer_latitude: null,
            customer_longitude: null,
            customer_aadhar: null,
            passport_number: null,
            // relation: member.relation ?? "",  
            book_for: member?.relation ?? "",
            dob: member.dob || null,
            customer_age: member.customer_age ?? (member.dob ? getAge(member.dob) : ""),
          };
          membersToPackageIdsArr.push(newMemberObj);
        }
      });
    });

    setMembersToPackageIds([...membersToPackageIdsArr]);
  };

  useEffect(() => {
    if (dataInitialized) {
      // Save to localstorage
      localStorage.setItem("cartdata", JSON.stringify({ cart }));
      cart?.length && mapMembersToPackages();
    }
  }, [cart, dataInitialized])

  useEffect(() => {
    if (dataInitialized && token) {
      if (errorMessage === RED_CART_ERROR_MESSAGES.cart_value_change) {
        setError(false)
        setErrorMessage("")
      }
      fetchCart("city changed");
    }
  }, [city, dataInitialized, token]);

  useEffect(() => {
    if (dataInitialized && token) {
      fetchUserInfo();
    }
  }, [dataInitialized, token]);

  useEffect(() => {
    if (dataInitialized) {
      cart?.length && recalculateCart();
      !cart?.length && !window.location.href.includes('bookings/edit?bookingId') && !window.location.href.includes('bookings/view?bookingId') && resetCart(true);
    }
  }, [cart, offer, collectionSlot, VIP?.VIP_Status, dataInitialized, isHardCopyAdded])  //subscriptionInCart

  useEffect(() => {
    if (token) {
      if (!oldToken) {
        // User has logged in, merge local cart with server cart
        addPackagesToCart(cart.map((item: CartItem) => item.product?.package?.id));
      } else {
        // User was already logged in
        // fetchCart();
      }
    } else {
      if (oldToken) {
        // User has logged out
        setCart([])
      } else {
        // Nothing to do
      }
    }
    setOldToken(token);
  }, [token])

  useEffect(() => {
    let customer_zone = selectedAddress?.city?.customer_zone;
    if (collectionDate && customer_zone)
      getAvailableSlots(collectionDate, customer_zone)
    else
      setAvailableSlots([])
  }, [selectedAddress, collectionDate])

  const addPackageToCart = async (packData: Package, upgrade_addon = true) => {
    if (upgrade_addon) {
      if (packData?.upgrade) {
        let suggestUpgrade = true;
        for (let i = 0; i < cart.length; i++) {
          if (cart[i].product.package.id === packData?.upgrade?.addon.id) {
            suggestUpgrade = false;
            break;
          }
        }

        if (suggestUpgrade) {
          setUpgradePackage({ ...packData });
        }
      }

      if (packData?.addons && packData?.addons.length > 0) {
        let suggestAddOn = [];
        let cart_packages = cart.map((x) => x?.product?.package?.id);
        packData?.addons?.map((item) => {
          if (!cart_packages?.includes(item?.addon?.id)) {
            suggestAddOn.push(item);
          }
        });

        setAddOnPackage([...suggestAddOn]);
      }
    }

    if (!token) {
      // If token is not present, update cart and save to localstorage
      setCart((prev) =>[{
        product: {
          id: packData?.id,
          package: packData
        },
        members: []
      }, ...prev]);
    } else {
      // Token is present, update cart on server
      try {
        setLoading(true);
        // @ts-ignore
        const resp = await fetcher("POST", "cart/", token, {
          package: packData?.id,
        });
        await fetchCart();
      } catch (err) {
        setError(true);
        setErrorMessage(err.message);
      } finally {
        setLoading(false);
      }
    }

    // --------------------Event Tracking---------------------
    let item = {
      item_id: packData?.id + "",
      item_name: packData?.name,
      currency: "INR",
      item_brand: "Redcliffe labs",
      item_category: packData?.package_or_test,
      price: packData?.package_city_prices?.offer_price ?? packData?.offer_price,
      quantity: 1,
    };
    // ------------------Moengage---------------------
    // @ts-ignore
    if (window?.Moengage) {
      //@ts-ignore
      Moengage.track_event("add_to_cart", item);
    }

    //---------------------GA------------------------
    //@ts-ignore
    if (window?.dataLayer) {
      //@ts-ignore
      item.quantity = 1;
      //@ts-ignore

      //@ts-ignore
      gtag && gtag("event", "add_to_cart", {
        currency: "INR",
        value: item?.price,
        items: [item]
      });
    }

    //--------------------End Event Tracking---------------------
  }

  const addPackagesToCart = async (packageIds: number[], fetchCartAfterAdd: boolean = true) => {
    try {
      setLoading(true);
      // @ts-ignore
      const response = await fetcher("POST", "cart/multiple/", token, {
        packages: packageIds.join(",")
      });
      if (fetchCartAfterAdd)
        fetchCart();
    } catch (error) {
      setError(true);
      setErrorMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  const addPackagesToMember = async (productIds: number[], packages: Package[], memberId: number, fetchCartAfterAdd: boolean = true): Promise<any> => {
    try {
      setLoading(true);
      //@ts-ignore
      const response: any = await fetcher("POST", "cart/add-packages-to-member/", token, {
        products: productIds,
        member: memberId,
      });
      if (fetchCartAfterAdd)
        fetchCart();
    } catch (error) {
      setError(true);
      setErrorMessage(error.message);
      setLoading(false)
    } finally {
      // setLoading(false)
    }

    //---------------Event Tracking--------------------------
    packages.forEach((pack: Package, index: number) => {
      try {
        //@ts-ignore
        gtag && gtag("event", "rcl_add_member_to_package", {
          package_id: pack?.id,
          patient_id: memberId,
          package_name: pack?.name,
        });
        //-------------------Moengage-------------------------
        //@ts-ignore
        window?.Moengage?.track_event("rcl_add_member_to_package", {
          package_id: pack?.id,
          patient_id: memberId,
          package_name: pack?.name,
        });
      } catch { }
    })
    //---------------End Event Tracking--------------------------
  }

  const removePackagesFromMember = async (productIds: number[], memberId: number): Promise<any> => {
    try {
      setLoading(true);
      //@ts-ignore
      const response: any = await fetcher("POST", "cart/remove-packages-from-member/", token, {
        products: productIds,
        member: memberId
      });
      fetchCart();
    } catch (error) {
      setError(true);
      setErrorMessage(error.message);
      setLoading(false)
    } finally {
      // setLoading(false)
    }
  }

  const addRemoveSubscription = (subscription: Subscription | null, status: boolean = false) => {
    if (subscription) {
      setSubscriptionInCart({
        status: status,
        subscription: {
          actual_amount: subscription.actual_amount ?? (subscription.subscription_amount * 5),
          discount_type: subscription.discount_type ?? "percentage",
          discount: subscription.discount ?? 10,
          id: subscription.id,
          is_active: subscription.is_active ?? true,
          name: subscription.name ?? "",
          package_type: subscription.package_type ?? "",
          subscription_amount: subscription.subscription_amount,
          subscription_text: subscription.subscription_text ?? (subscription.timeperiod_days / 365) + " Year",
          timeperiod_days: subscription.timeperiod_days,
        }
      })
    } else {
      setSubscriptionInCart({
        subscription: null,
        status: false,
      })
    }
  }

  const fetchCart = async (reason?: string, returnCart: boolean = false) => {
    if (cartAbortcontroller) {
      cartAbortcontroller.abort();
    }
    cartAbortcontroller = new AbortController();
    try {
      setLoading(true);
      const resp = await fetcher("GET", `cart/family-cart-list-v2/?city=${city}`, token, null, cartAbortcontroller.signal);

      // Check Whether City is Changed to display cart offer price changed message
      if (reason === "city changed") {
        let totalOfferPrice = 0;
        resp?.length && resp.forEach((item: CartItem) => {
          let itemOfferPrice = item?.product?.package?.package_city_prices?.offer_price
            || item?.product?.package?.offer_price
          let membersCount = item?.members?.length || 0;
          totalOfferPrice += (itemOfferPrice * membersCount)
        })
        if (cartInfo.offerPrice && (totalOfferPrice !== cartInfo.offerPrice)) {
          setError(true)
          setErrorMessage(RED_CART_ERROR_MESSAGES.cart_value_change);
        }
      }

      setCart(resp);
      setUniquelyMappedMembersIds(resp);
      if (returnCart)
        return resp;
    } catch (err) {
      console.log("cart err", err);
      if (err.name !== "AbortError") {
        setError(true);
        setErrorMessage(err.message);
        resetCart(false);
      }
    } finally {
      setLoading(false);
    }
  }

  const setUniquelyMappedMembersIds = (resp: CartItem[]) => {
    let uniqueMembersIds: number[] = []
    resp.forEach((item: CartItem) => {
      item?.members?.forEach((member: Member) => {
        if (!uniqueMembersIds.includes(member.id)) {
          uniqueMembersIds.push(member.id);
        }
      })
    })
    setUniqueMappedMembersIds([...uniqueMembersIds]);
  }

  const removePackageFromCart = async (productId: number, packageId: number, cartItem: CartItem ) => {
    if (!token) {
      // Remove from local cart
      setCart((prev) => prev.filter((item: CartItem) => item.product?.package?.id !== packageId));
     
    } else {
      // Remove from server cart
      try {
        setLoading(true);
        // @ts-ignore
        const response = await fetcher("DELETE", `cart/${productId}/`, token);
        fetchCart();
      } catch (error) {
        setError(true);
        setErrorMessage(error.message);
        setLoading(false);
      } finally {
        // setLoading(false);
      }
    }


    // --------------------Event Tracking--------------------
    let item = {
      item_id: cartItem.product.package.id + "",
      item_name: cartItem.product.package.name,
      currency: "INR",
      item_brand: "Redcliffe labs",
      price: cartItem.product.package?.package_city_prices?.offer_price ?? cartItem.product.package?.offer_price,
      item_category: cartItem.product.package.package_or_test,
      quantity: 1,
    }

    // -----------------------GA---------------
    //@ts-ignore
    if (window?.dataLayer) {
      //@ts-ignore
      item.quantity = 1
      //@ts-ignore

      //@ts-ignore
      gtag && gtag("event", "remove_from_cart", {
        currency: "INR",
        value: item?.price,
        items: [item]
      })
    }

    //-------------------MOENGAGE------------------------
    //@ts-ignore
    if (window?.Moengage) {
      //@ts-ignore
      Moengage.track_event("remove_from_cart", item);
    }
    // --------------------End Event Tracking--------------------
  }

  const addMembersToPackage = async (product: number, member: number[], pack: Package) => {
    if (uniqueMappedMembersIds.length < 5 || uniqueMappedMembersIds.includes(member[0])) {
      try {
        setLoading(true);
        // @ts-ignore
        const response = await fetcher("POST", `cart/add-member-to-package/`, token, {
          product,
          member
        });
        await fetchCart();
      } catch (error) {
        setError(true);
        setErrorMessage(error.message);
      } finally {
        setLoading(false);
      }

      //---------------Event Tracking--------------------------
      //@ts-ignore
      gtag("event", "rcl_add_member_to_package", {
        package_id: pack?.id,
        patient_id: member[0],
        package_name: pack?.name,
      });
      //-------------------Moengage-------------------------
      //@ts-ignore
      window?.Moengage?.track_event("rcl_add_member_to_package", {
        package_id: pack?.id,
        patient_id: member[0],
        package_name: pack?.name,
      });
      //---------------End Event Tracking--------------------------
    } else {
      // alert("You can add upto 5 unique members")
      setError(true);
      setErrorMessage(RED_CART_ERROR_MESSAGES.max_members);
    }
  }

  const removeMemberFromPackage = async (product: number, member: number) => {
    try {
      setLoading(true);
      // @ts-ignore
      const response = await fetcher("POST", `cart/remove-family-cart/`, token, {
        product,
        member
      });
      fetchCart();
    } catch (error) {
      setError(true);
      setErrorMessage(error.message);
      // setLoading(false);
    } finally {
      setLoading(false);
    }
  }

  const deleteCart = async () => {
    try {
      setLoading(true);
      await fetcher("DELETE", "cart/", token)
      fetchCart();
    } catch (error) {
      setError(true)
      setErrorMessage(error.message)
      setLoading(false)
    } finally {
      // setLoading(false)
    }
  }

  const getFormattedDate = (dateObj: Date) => {
    return (
      dateObj.getFullYear()
      + "-" + (dateObj.getMonth() + 1).toString().padStart(2, '0')
      + "-" + dateObj.getDate().toString().padStart(2, '0')
    )
  }

  const isExpressSlot = (slot: Slot) => {
    if (!slot || (collectionDate !== getFormattedDate(new Date())))
      return false;

    let slotStartDateTime = new Date(collectionDate+" "+slot?.start_time1hr);
    let slotEndDateTime = new Date(collectionDate+" "+slot?.end_time1hr);
    let currMilliseconds = Date.now();
    let slotStartMilliseconds = slotStartDateTime.getTime();
    let slotEndMilliseconds = slotEndDateTime.getTime();

    if ((slotEndMilliseconds - currMilliseconds > (EXPRESS_SLOT.min_time_diff - EXPRESS_SLOT.buffer_time)) && (slotStartMilliseconds - currMilliseconds < 5400000))
      return true;
    return false;
  }

  const getAvailableSlots = async (date: string, customer_zone: number) => {
    try {
      setLoading(true);
      setSlotLoading(true);
      setAvailableSlots([]);
      setCollectionSlot(null);
      const response = await fetcher("GET", `booking/booking_slot_collection_date/?collection_date=${date}&customer_zone=${customer_zone}`, token);
      let allSlots: Slot[] = [...response?.results[0]?.zone_data?.time_slots]
      let validSlots: Slot[] = [];
      allSlots.forEach((slot: Slot) => {
        // console.log("collectionDate",date)
        // let slotStartDateTime = new Date(date);
        // let slotStartTimeArr = slot?.start_time.split(':');
        // slotStartDateTime.setHours(parseFloat(slotStartTimeArr[0]));
        // slotStartDateTime.setMinutes(parseFloat(slotStartTimeArr[1]));
        // slotStartDateTime.setSeconds(parseFloat(slotStartTimeArr[2]));

        let slotEndDateTime = new Date(date);
        let slotEndTimeArr = slot?.end_time.split(':');
        slotEndDateTime.setHours(parseFloat(slotEndTimeArr[0]));
        slotEndDateTime.setMinutes(parseFloat(slotEndTimeArr[1]));
        slotEndDateTime.setSeconds(parseFloat(slotEndTimeArr[2]));

        let currMilliseconds = Date.now();
        // let slotStartMilliseconds = slotStartDateTime.getTime();
        let slotEndMilliseconds = slotEndDateTime.getTime();

        if ((slotEndMilliseconds - currMilliseconds > (EXPRESS_SLOT.min_time_diff - EXPRESS_SLOT.buffer_time)) && slot.available_slots > 0) {
          validSlots.push(slot)
        }
      })
      validSlots.sort((a: any, b: any) => {
        let numA = Number(a.start_time[0] + a.start_time[1] + a.start_time[3] + a.start_time[4] + a.start_time[6] + a.start_time[7])
        let numB = Number(b.start_time[0] + b.start_time[1] + b.start_time[3] + b.start_time[4] + b.start_time[6] + b.start_time[7])
        if (numA < numB)
          return -1
        if (numA > numB)
          return 1
        return 0
        // if (Number(a.start_time[0] + a.start_time[1]) < Number(b.start_time[0] + b.start_time[1]))
        //   return -1;
        // if (Number(a.start_time[0] + a.start_time[1]) > Number(b.start_time[0] + b.start_time[1]))
        //   return 1;
        // if(Number(a.start_time[3] + a.start_time[4]) < Number(b.start_time[3] + b.start_time[4]))
        //   return -1;
        // if(Number(a.start_time[3] + a.start_time[4]) > Number(b.start_time[3] + b.start_time[4]))
        //   return 1;
        // if(Number(a.start_time[6] + a.start_time[7]) < Number(b.start_time[6] + b.start_time[7]))
        //   return -1;
        // if(Number(a.start_time[6] + a.start_time[7]) > Number(b.start_time[6] + b.start_time[7]))
        //   return 1;
        // return 0
      })
      setAvailableSlots([...validSlots])
    } catch (error) {
      setError(true);
      setErrorMessage(error.message);
      setAvailableSlots([])
    } finally {
      setLoading(false);
      setSlotLoading(false);
    }
  }

  // const setCollectionDate = (date: string) => {
  //   setCollDate(date)
  //   // setAvailableSlots([])
  //   // const customer_zone = selectedAddress && selectedAddress?.city?.customer_zone
  //   // console.log("date customer_zone",date,customer_zone);
  //   // date && customer_zone && getAvailableSlots(date, customer_zone)
  // }

  // const setCollectionSlot = (slot: Slot) => {
  //   setCollSlot(slot);
  // }

  const fetchUserInfo = async () => {
    try {
      setLoading(true);
      const resp = await Promise.all([
        fetcher("GET", `coupon/redcash/`, token),
        fetcher("GET", `coupon/referral-current-balance/`, token)
      ]);
      setUserInfo({
        ...userInfo,
        redcash: {
          loaded: true,
          coins: resp[0]?.results?.length && resp[0].results[0]?.coins,
          consumption: 0,
          redcash_percentage: resp[0]?.results?.length && resp[0].results[0]?.redcash_percentage,
        },
        referral: {
          loaded: true,
          ...resp[1],
        }
      });
    } catch (error) {
      setError(true);
      setErrorMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  const revokeVipAndMemberDiscount = () => {    
    let revoke = false
    if (offer?.coupon?.collection_charge){
      revoke = true
    }
  return revoke
  }

  const deemAsVIP = (): boolean => {
    if ((subscriptionInCart.subscription && subscriptionInCart.status) || (VIP.VIP_Status && (VIP.VIP_Bookings < 10))) {
      return true;
    }
    return false;
  }

  const getVIPDiscount = (): number => {
    if ((subscriptionInCart.subscription))
      return subscriptionInCart.subscription.discount
    return VIP.VIP_Discount;
  }

  // @ts-ignore
  const getVIPDiscountType = (): string => {
    if ((subscriptionInCart.subscription))
      return subscriptionInCart.subscription.discount_type
    return VIP.VIP_DiscountType;
  }

  const checkForOnePlusOnePackage = () => {
    let onePlusOnePackagePresent = false

    for (let i = 0; i < cart?.length; i++) {
      const element = cart[i];
      if (element.product?.package.no_patients > 1 ){
        onePlusOnePackagePresent = true
        break;
      }
    }
    return onePlusOnePackagePresent
  }

  const recalculateCart = async () => {
    // Calculate cart price
    
    const calc = {
      items: 0, //count of mapped_members of all products
      packagePrice: 0, // Sum of Package prices
      offerPrice: 0, // Sum of Offer prices
      phleboCost: 0, // Applicable phlebo cost
      totalPrice: 0, // Total price including phlebo cost
      vipPhleboCostDiscount: 0, // Phlebo Cost Discount due to VIP Status
      vipDiscount: 0, // VIP Discount
      discountedPrice: 0, // Run down the price after applying discounts
      subscriptionAmount: 0,// Cost of the VIP Membership Added To Cart
      hardCopyAdded:false,
    }

    cart.forEach((item: CartItem) => {
      calc.items += item?.members?.length || 0;
      const normalizedPatients = Math.ceil((item?.members?.length ?? 0) / (item?.product?.package?.no_patients || 1));
      calc.packagePrice += (item.product?.package?.package_city_prices?.package_price || item.product?.package?.package_price) * normalizedPatients;
      calc.offerPrice += (item.product?.package?.package_city_prices?.offer_price || item.product?.package?.offer_price) * normalizedPatients;
    });

    // if (calc.offerPrice < (collectionSlot?.minimum_amount_phlebo_cost ?? 0)) {
    //   calc.phleboCost = (collectionSlot?.phlebo_cost ?? 0);
    // }
    calc.vipPhleboCostDiscount = calc.phleboCost;
    calc.vipDiscount = Math.ceil(calc.offerPrice * (getVIPDiscount() / 100));

    if (VIP.VIP_Status && (VIP?.VIP_Bookings ?? 0) >= 10) {
      calc.vipPhleboCostDiscount = calc.vipDiscount = 0;
    }

    if (collectionSlot && isExpressSlot(collectionSlot) && !revokeVipAndMemberDiscount()) {
      calc.phleboCost = EXPRESS_SLOT.charges;
      calc.vipPhleboCostDiscount = 0;
    }

    calc.totalPrice = calc.offerPrice + calc.phleboCost;

    if (deemAsVIP()) {
      calc.discountedPrice = calc.totalPrice - calc.vipPhleboCostDiscount - calc.vipDiscount;
    } else {
      calc.discountedPrice = calc.totalPrice
    }

    if (subscriptionInCart.status) {
      calc.subscriptionAmount = subscriptionInCart?.subscription?.subscription_amount ?? 0
    }

    if (offer.type === "clubbed" || offer.type === "redcash" || offer.type === "referral") {
      let referral = 0; // Referral discount
      let redCash = 0; // Redcash Used
      let availableRedcash =  (userInfo?.redcash?.coins ?? 0) + (editBookingData?.redcashUsed ?? 0);
      // Apply redcash first
      if (offer.redcash) {
        if (userInfo.redcash.loaded && availableRedcash > 0) {
          redCash = calc.discountedPrice * ((userInfo.redcash.redcash_percentage ?? 10) / 100);
          redCash = Math.floor(Math.min(redCash, availableRedcash));
          calc.discountedPrice = calc.discountedPrice - redCash;
        }
      }
      if (offer.referral) {
        if (userInfo.referral.loaded && userInfo.referral.current_point && userInfo.referral.current_point > 0) {
          referral = Math.ceil(Math.min(calc.discountedPrice, userInfo.referral.current_point));
          calc.discountedPrice = calc.discountedPrice - referral;
        }
      }
      setCartInfo({
        ...initialCartInfo,
        referral: {
          applied: !!referral,
          amount: referral,
        },
        redcash: {
          applied: !!redCash,
          amount: redCash
        },
        memberShipDiscount:{
          applied:false,
          amount: 0
        },
        ...calc
      })
    } else if (offer.type === "coupon" && offer.coupon) {
      let couponDiscount = 0; // Coupon discount Used
      const coupon = offer.coupon as Coupon;

      let coupon_error: string | null = null;
      if (coupon?.collection_charge){
        if (coupon?.code !== campaignCoupon?.code){
          coupon_error = `Coupon is not applicable`;
          setError(true);
          setErrorMessage(coupon_error);
        }
      }
      if ((coupon.minimum_price ?? 0) > calc.discountedPrice) {
        coupon_error = `Total price is less than the minimum price ₹${coupon?.minimum_price} required for coupon to be applied`;
        setError(true);
        setErrorMessage(coupon_error);
      }
      if (coupon_error) {
        setCartInfo({
          ...initialCartInfo,
          coupon: {
            applied: false,
            amount: 0,
            redcash: 0,
            coupon: null,
            error: coupon_error,
          },
          ...calc
        });
        setOffer({ ...initializeOffer });
        return;
      }

      // Apply Coupon
      let additional_discount = false;
      let coupon_discount = coupon.discount ?? 0;
      let coupon_discount_type = coupon.discount_type;
      let redcash = 0;
      if (coupon.is_red_cash) {
        if (coupon.discount_type === 'amount')
          redcash = coupon.discount
        else if (coupon.discount_type === 'percentage')
          redcash = Math.floor((coupon.discount * calc.discountedPrice) / 100);

        if (coupon.additional_discount_type && (coupon.additional_discount ?? 0) > 0) {
          // Apply additional discount
          additional_discount = true;
          coupon_discount = coupon.additional_discount ?? 0;
          coupon_discount_type = coupon.additional_discount_type;
        } else {
          // Red cash coupon, no discount allowed
          setCartInfo({
            ...initialCartInfo,
            coupon: {
              applied: true,
              amount: 0,
              redcash: redcash,
              coupon,
              error: null,
            },
            ...calc
          });
          return;
        }
      }

      if (!coupon.is_red_cash || additional_discount) {
        let allowedPackagesPrice = 0;
        if (coupon.packages?.length) {
          coupon.packages.forEach(({ id: packageId }) => {
            if (cartByPackage[packageId]) {
              allowedPackagesPrice += (cartByPackage[packageId].product.package?.package_city_prices?.offer_price || cartByPackage[packageId].product.package?.offer_price) * (Math.ceil((cartByPackage[packageId]?.members?.length ?? 0) / (cartByPackage[packageId]?.product?.package?.no_patients ?? 1)));
            }
          });
          allowedPackagesPrice += (calc.phleboCost - calc.vipPhleboCostDiscount)
          // couponDiscount = Math.min(coupon_discount, allowedPackagesPrice);
        } else {
          allowedPackagesPrice = calc.discountedPrice;
        }
        if (coupon_discount_type === 'amount') {
          couponDiscount = Math.min(coupon_discount, Math.min(calc.discountedPrice, allowedPackagesPrice));
        } else if (coupon_discount_type === 'percentage') {
          couponDiscount = allowedPackagesPrice * (coupon_discount / 100);
          if (coupon.upper_limit) {
            couponDiscount = Math.min(couponDiscount, coupon.upper_limit);
          }
          couponDiscount = Math.ceil(couponDiscount);

          // if coupon's upper_limit_percentage is not present, then we will use the upper limit percentage coming from "shortprofile" API
          if (!coupon?.upper_limit_percentage) {
            coupon.upper_limit_percentage = useProfile?.profile?.coupon_upper_limit_percentage ?? 0;
          }

          // setting the maximum discount price a user can get per booking
          const maxDiscountPerBooking: number = Math.ceil((deemAsVIP() ? (calc?.offerPrice + calc?.phleboCost - calc?.vipPhleboCostDiscount) : calc.discountedPrice) * (coupon?.upper_limit_percentage / 100));

          // getting the total of coupon amount and vip discount
          let maximumCouponDiscount: number | null = null;
          if (deemAsVIP()) {
            maximumCouponDiscount = maxDiscountPerBooking - calc.vipDiscount;
            maximumCouponDiscount = Math.max(0, maximumCouponDiscount)
          } else {
            maximumCouponDiscount = maxDiscountPerBooking;
          }

          // if (deemAsVIP() && isExpressSlot(collectionSlot)) {
          //   maximumCouponDiscount = Math.ceil((calc.offerPrice + calc.phleboCost) * ((coupon.upper_limit_percentage - getVIPDiscount()) / 100));
          //   maximumCouponDiscount = Math.max(0, maximumCouponDiscount);
          // }

          couponDiscount = Math.min(couponDiscount, maximumCouponDiscount);
        }
        calc.discountedPrice = calc.discountedPrice - couponDiscount;
        setCartInfo({
          ...initialCartInfo,
          coupon: {
            applied: !!couponDiscount,
            amount: couponDiscount,
            redcash: redcash,
            coupon,
            error: null,
          },
          ...calc
        });
        if (!couponDiscount) {
          coupon_error = `No discount is applicable`;
          setError(true);
          setErrorMessage(coupon_error);
        }
      }
    } else if (offer.type === "giftcard" && offer.giftcard) {
      let giftcard_error: string | null = null;
      let giftcard_discount = 0;
      if (!offer.giftcard.is_active) {
        giftcard_error = RED_CART_ERROR_MESSAGES.giftcard_expired;
      } else if (offer.giftcard.amount <= 0) {
        giftcard_error = RED_CART_ERROR_MESSAGES.giftcard_zero_balance;
      } else {
        giftcard_discount = Math.min((offer.giftcard.amount ?? 0), calc.discountedPrice);
        calc.discountedPrice = calc.discountedPrice - giftcard_discount;
      }
      if (giftcard_error) {
        setError(true)
        setErrorMessage(giftcard_error);
        setOffer({ ...initializeOffer });
      }
      setCartInfo({
        ...initialCartInfo,
        giftcard: {
          applied: !!giftcard_discount,
          amount: giftcard_discount,
          giftcard: giftcard_error ? null : offer.giftcard,
          error: giftcard_error
        },
        ...calc
      })
    } else if (
      (offer.type === 'member_discount' || offer.type === null) && offer.memberDiscount && calc.totalPrice > 798 && !checkForOnePlusOnePackage() 
    ) {      

      let price = 0;
      let discountAmount = 0  
      let cumulativePrice = calc.discountedPrice

      if (calc.totalPrice > 798){
        if (uniqueMappedMembersIds?.length <= 1){
          price = calc.discountedPrice
          discountAmount = 0
        } else if (uniqueMappedMembersIds?.length === 2){
          discountAmount = Math.ceil(0.05 * cumulativePrice)
          price = cumulativePrice - discountAmount
        } else if (uniqueMappedMembersIds?.length === 3) {
          discountAmount = Math.ceil(0.10 * cumulativePrice)
          price = cumulativePrice - discountAmount
        } else if (uniqueMappedMembersIds?.length > 3) {
          discountAmount = Math.ceil(0.15 * cumulativePrice)
          price = cumulativePrice - discountAmount
        }
  
        calc.discountedPrice = price 
        
        setCartInfo({
          ...initialCartInfo,
         memberShipDiscount:{
          applied: uniqueMappedMembersIds?.length <= 1 ? false : true,
          amount:Math.ceil(discountAmount)
         },
          ...calc
        })
      } else { 
        setCartInfo({
          ...initialCartInfo,
          ...calc
        })
      }

    } else {
      // Nothing is applicable
      setCartInfo({
        ...initialCartInfo,
        ...calc,
        redcash:{
          applied:false,
          amount:0
        },
        referral:{
          applied:false,
          amount:0
        },
        memberShipDiscount:{
          applied:false,
          amount:0
        },
        coupon: {
          applied: false,
          amount: 0,
          redcash: 0,
          coupon: null,
          error:''
        },
        // memberShipDiscount:false,
      });
    }
  }

  const isCouponValid = async (couponCode: string, bookingId = "") => {
    let res = null;
    if (couponCode && (!couponCode.startsWith('ADDFAMILY') && couponCode !=='REDCASH5PER' && couponCode !== 'REDCASH25PER')) {
      try {
        setLoading(true);
        res = await fetcher("GET", `coupon/red_validate/${couponCode}/?source_type=${deviceType === "mobile" ? "mweb" : "dweb"}${bookingId ? "&booking_id=" + bookingId : ""}`, token);
      } catch (error) {
        setErrorMessage(error?.response?.error ?? "Coupon Invalid")
        res = error?.response;
      } finally {
        setLoading(false);
      }
    }
    return res;
  };

  const fetchGiftCard = async (giftCard: string) => {
    try {
      setLoading(true);
      return await fetcher("GET", `coupon/gift_card/?code=${giftCard}`, token);
    } catch (error) {
      setError(true);
      setErrorMessage(error.message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const fetchCoupons = async (couponCode: string = "") => {
    try {
      setLoading(true)
      let resp = await fetcher("GET", `coupon/v2/customer-data/?code=${couponCode}&source_type=${deviceType === "mobile" ? "mweb" : "dweb"}`, token);
      if (resp && resp?.results?.length) {
        let filteredCoupons: Coupon[] = []
        filteredCoupons = resp.results.filter((coupon: Coupon) => {
          if (coupon.org_type === 'homedx' && coupon.is_active) {
            if (coupon?.packages?.length) {
              let couponPackageInCart = false
              for (let index = 0; index < coupon.packages.length; index++) {
                const couponPackage = coupon.packages[index];
                cart.forEach((item: CartItem) => {
                  if (item.product.package.id === couponPackage.id)
                    couponPackageInCart = true
                })
                if (couponPackageInCart)
                  return true
              }
              return false;
            }
            return true
          }
          return false
        })
        setCouponsData([...filteredCoupons])
        return ([...filteredCoupons])
      }
      else {
        setCouponsData([]);
        // if (couponCode) {
        //   setError(true);
        //   setErrorMessage(RED_CART_ERROR_MESSAGES.coupon_invalid);
        // }
      }
    } catch (error) {
      setError(true);
      setErrorMessage(error.message);
      setCouponsData([])
    } finally {
      setLoading(false);
    }
  };

  const isCouponApplicable = (coupon: Coupon) => {
    if (coupon && coupon.is_active && coupon.org_type === "homedx") {
      if (coupon.minimum_price && coupon.minimum_price > (cartInfo.totalPrice-cartInfo.vipDiscount??0)) {
        return false;
      }
      if (coupon.packages?.length) {
        return coupon.packages.some(({ id }) => cartByPackage[id]);
      }
      return true;
    }
    return false;
  }

  const applyCoupon = async (coupon: Coupon | null, couponValidated: boolean = false) => {
    if (!coupon) {
      // && offer.type!=="redcash"
      setOffer({
        ...offer,
        type: null, //offer.type === "coupon" ? null : offer.type,
        coupon: null,
        redcash: false,
        referral: false,
        giftcard: null,
      });
      return true;
    }
    if (couponValidated || (await isCouponValid(coupon?.code))?.status) {
      setOffer({
        type: "coupon",
        coupon,
        referral: false,
        redcash: false,
        giftcard: null,
        memberDiscount:null
      });
      return true;
    }
    return false;
  }

  const applyReferral = async (status: boolean) => {
    if (status) {
      setOffer({
        ...offer,
        type: offer.redcash ? "clubbed" : "referral",
        referral: true,
      })
    } else {
      setOffer({
        ...offer,
        type: offer.redcash ? "redcash" : null,
        referral: false
      });
    }
  }

  const applyRedCash = async (status: boolean) => {
    if (status) {
      setOffer({
        ...offer,
        type: offer.referral ? "clubbed" : "redcash",
        redcash: true,
      })
    } else {
      setOffer({
        ...offer,
        type: offer.referral ? "referral" : null,
        redcash: false
      });
    }
  }

 
  const applyMemberDiscount = async (status:boolean) => {


    if ((cartInfo.totalPrice > 798) && !checkForOnePlusOnePackage() && !offer?.coupon?.collection_charge && !offer?.coupon?.should_autoapply){
      if (status) {
        setOffer(prev => ({
          ...prev,
          type: 'member_discount',
          memberDiscount: true,
        }))
      } else {
        setOffer({
          ...offer,
          type: null,
          memberDiscount: false
        });
      }
    }
  }


  const applyGiftCard = async (giftCard: string | null) => {
    if (!giftCard) {
      setOffer({
        ...offer,
        type: null,
        giftcard: null
      });
      return true;
    } else {
      const giftCardData = await fetchGiftCard(giftCard);
      if (!giftCardData || !giftCardData.results.length) {
        setError(true);
        setErrorMessage(RED_CART_ERROR_MESSAGES.giftcard_invalid)
        return false;
      }
      setOffer({
        type: "giftcard",
        coupon: null,
        referral: false,
        redcash: false,
        giftcard: giftCardData.results[0],
        memberDiscount:null
      });
      return true;
    }
  }

  const addRemoveHardCopy = (status:boolean) => {
    setIsHardCopyAdded(!status)
  }

  const validateDataForBooking = () => {
    if (!members?.length) {
      setError(true)
      setErrorMessage(RED_CART_ERROR_MESSAGES.add_member)
      return false
    }
    for (let index = 0; index < cart.length; index++) {
      const item: CartItem = cart[index];
      if (!item?.members?.length) {
        setError(true)
        setErrorMessage(RED_CART_ERROR_MESSAGES.map_member)
        // let ele = document.getElementsByName()
        return false;
      }
      // if ((item?.members?.length % (item?.product?.package?.no_patients || 1)) !== 0) {
      //   setError(true);
      //   setErrorMessage(RED_CART_ERROR_MESSAGES.map_member);
      //   return false;
      // }
    }
    if (!selectedAddress) {
      setError(true)
      setErrorMessage(RED_CART_ERROR_MESSAGES.address)
      return false;
    }
    if (!collectionSlot?.id) {
      setError(true)
      setErrorMessage(RED_CART_ERROR_MESSAGES.slot);
      return false;
    }
    return true;
  }

  const initializeCart = async (bookingDetails: Booking | null, addPackagesAndMembers: boolean = true) => {
    if (bookingDetails) {
      //member and package mapping for edit booking initialization
      let packageIds: number[] = [];
      let memberToPackages: { [key: number]: number[] } = {};
      let memberId: number = bookingDetails?.booking_status !== "cancelled" || bookingDetails?.pickup_status !== "cancelled" ? bookingDetails?.customerid : null;

      if (addPackagesAndMembers && memberId) {
        bookingDetails?.packages.forEach((pack: BookingPackage) => {
          packageIds.push(pack?.id);
          if (!memberToPackages[memberId])
            memberToPackages[memberId] = []
          memberToPackages[memberId].push(pack?.id);
        })

        bookingDetails?.additional_members?.forEach((member: AdditionalMembers) => {
          memberId = member?.booking_status !== "cancelled" || member?.pickup_status !== "cancelled" ? member?.customerid : null;
          member?.packages?.forEach((pack: BookingPackage) => {
            if (memberId) {
              if (!packageIds.includes(pack?.id))
                packageIds.push(pack?.id);
              if (!memberToPackages[memberId])
                memberToPackages[memberId] = []
              memberToPackages[memberId].push(pack?.id);
            }

          })
        })

        await addPackagesToCart(packageIds, false);
        let cartArr: CartItem[] = [];
        cartArr = await fetchCart("", true);
        // await (new Promise((resolve, reject) => {
        //   setTimeout(() => {
        //     resolve('success');
        //   }, 10000)
        // }))

        let packageIdToProductId: { [key: number]: number } = {}
        cartArr?.forEach((item: CartItem) => {
          packageIdToProductId[item.product.package.id] = item.product.id
        })

        const entries = Object.entries(memberToPackages)
        for (let i = 0; i < entries.length; i++) {
          const [key, value] = entries[i]
          await addPackagesToMember(value.map((packageId) => packageIdToProductId[packageId]), [], Number((key)), false)
        }
      }

      await fetchCart();

      if (bookingDetails?.amount?.subscription_amount) {
        const subscriptionsRes = await fetch(`${PrefixApi}auth/subscriptions/`);
        const subscriptions = await subscriptionsRes.json();

        let subscriptionPlans = subscriptions?.results?.sort((a: Subscription, b: Subscription) => a.subscription_amount - b.subscription_amount);
        if (subscriptionPlans?.length) {
          dispatch(setVIP_Status(true));
          dispatch(setVIP_Discount(subscriptionPlans[0]?.discount));
          dispatch(setVIP_DiscountType(subscriptionPlans[0].discount_type))
          addRemoveSubscription(subscriptionPlans[0], true)
        }
      }

      let appliedCoupon = (bookingDetails?.coupon_applied?.code !== "REDCASH25PER" && bookingDetails?.coupon_applied?.code !== "REDCASH100PER" && bookingDetails?.coupon_applied?.code !== "REDCASH5PER") ? bookingDetails?.coupon_applied?.code : "";
      if (appliedCoupon && addPackagesAndMembers) {
        let couponValidityRes = await isCouponValid(bookingDetails?.coupon_applied?.code, bookingDetails?.pk + "")
        if (couponValidityRes?.status)
          applyCoupon(bookingDetails?.coupon_applied, true)
      }

      if (bookingDetails?.amount?.redcash) {
        applyRedCash(true);
      }

      if (bookingDetails?.amount?.hard_copy_cost > 0) {
        setIsHardCopyAdded(true);
      } else {
        setIsHardCopyAdded(false);
      }

      setCollectionDate(bookingDetails?.collection_date);
      const addressToSelect: EditBookingAddress = {
        latitude: bookingDetails?.customer_latitude,
        longitude: bookingDetails?.customer_longitude,
        address_line2: bookingDetails?.address_line2,
        house_number: bookingDetails?.customer_address,
        street_name: bookingDetails?.landmark,
      }
      const slotToSelect: EditBookingSlot = bookingDetails?.collection_slot;
      const redcashUsed: number = bookingDetails?.amount?.redcash;
      const amountPaid: number = bookingDetails?.amount?.paid_amount;
      const receiveableAmount: number = bookingDetails?.amount?.receivable_amount;
      const phleboAssignTime: string = bookingDetails?.phlebo_assign_time;
      setEditBookingData({ address: addressToSelect, collectionDate: bookingDetails?.collection_date, collectionSlot: slotToSelect, redcashUsed, amountPaid, receiveableAmount, phleboAssignTime });

      //Member sorting logic added for edit booking initialization
      localStorage?.removeItem('selectedMemberSorting');
      let tempMembers: string[] = [];
      bookingDetails?.booking_status !== "cancelled" || bookingDetails?.pickup_status !== "cancelled"
        ? tempMembers.push(bookingDetails?.customerid?.toString()) : null;
      let additionalMembers = bookingDetails?.additional_members?.filter(
        (member: any) => { return member?.booking_status !== "cancelled" || member?.pickup_status !== "cancelled"; }
      );
      let sortedBookingIds = additionalMembers?.map((member) => member?.id)?.sort((a: number, b: number) => a - b);
      sortedBookingIds?.map((bookingid) => {
        let tempMember = additionalMembers?.find((member) => { return member?.id === bookingid });
        tempMember && tempMembers.push(tempMember?.customerid?.toString());
      });
      localStorage.setItem('selectedMemberSorting', tempMembers?.toString());
    }
  }

  const resetCart = (isCartEmpty: boolean) => {
    !isCartEmpty && setCart([]);    //can be removed
    setCollectionDate("");
    setCollectionSlot(null)
    setAvailableSlots([]);
    setCartInfo(initialCartInfo);
    setUserInfo(initializeUserInfo)
    setOffer(initializeOffer);
    setCouponsData([]);
    setSubscriptionInCart(initializeSubscriptionInCart);
    setMembersToPackageIds([]);
    setSortedMembersToPackageIds([]);
    setUniqueMappedMembersIds([]);  //can be removed
    localStorage?.removeItem("localCart");
    // localStorage.removeItem("cartdata");
    localStorage?.removeItem('selectedMemberSorting');
  }

  const getCurrentDate = () => {
    let dateObj = new Date();
    return (
      dateObj.getFullYear()
      + "-" + (dateObj.getMonth() + 1).toString().padStart(2, "0")
      + "-" + dateObj.getDate().toString().padStart(2, "0")
    )
  }

  const createBooking = async () => {
    // let mainMember: MemberToPackageIds = membersToPackageIds[0];
    let mainMember: MemberToPackageIds = sortedMembersToPackageIds[0];
    let data = {
      booking_date: getCurrentDate(),
      collection_slot: collectionSlot && collectionSlot.id,
      express_slot: isExpressSlot(collectionSlot),
      collection_date: collectionDate,
      customer_name: mainMember.first_name,
      dob: mainMember.dob,
      customer_age: mainMember.customer_age,
      designation: mainMember?.designation ?? "Mr",
      customer_gender: mainMember.customer_gender,
      customerid: mainMember.id,
      book_for: mainMember.book_for,

      customer_phonenumber: useProfile.profile.phonenumber,
      customer_altphonenumber: useProfile.profile.phonenumber,
      customer_whatsapppnumber: useProfile.profile.phonenumber,

      is_redcash_applied: cartInfo.redcash.applied ? "true" : "",
      is_referral_applied: cartInfo.referral.applied ? "true" : "",
      coupon_applied: cartInfo.coupon.applied ? cartInfo.coupon.coupon?.id : null,
      gift_card_code: cartInfo.giftcard.applied ? cartInfo.giftcard?.giftcard?.code : "",
      requested_for_hard_copy: isHardCopyAdded,
      member_discount_applied: cartInfo.memberShipDiscount.applied ? true: false,
      is_campaign_coupon: cartInfo?.coupon?.coupon?.collection_charge ? true: false,
      customer_longitude: selectedAddress?.longitude,
      customer_latitude: selectedAddress?.latitude,
      customer_zone: selectedAddress?.city?.customer_zone,
      customer_landmark: selectedAddress?.address_line1,
      customer_address: selectedAddress?.house_number,
      address_line2: selectedAddress?.address_line2,
      landmark: selectedAddress.street_name,
      customer_email: useProfile?.profile?.email,
      customer_pincode: selectedAddress?.customer_pincode,

      packages: mainMember.packages,
      // add_family_members: membersToPackageIds.slice(1),
      add_family_members: sortedMembersToPackageIds.slice(1),
      app: "consumer_website",
    };

    if (subscriptionInCart.status) {
      //@ts-ignore
      data.subscription = subscriptionInCart.subscription?.id
    }

    let createBookingUrl = "booking/customer/create/?app=web_consumer&version=2"

    if (editBookingData){
      let bookingId = JSON.parse(sessionStorage.getItem('booking-edit'))?.bookingId
      createBookingUrl = `booking/customer/v2/${bookingId}/?app=web_consumer&version=2`
    }

    try {
      setBookingInitiated(true)
      let res = await fetcher(editBookingData ? "PUT" :"POST", `${createBookingUrl}`, token, data);
      return res;
    } catch (error) {
      const errRes = error?.response;
      let errMsg = "";

      if (Array.isArray(errRes?.errors)) {
        errMsg = errRes.errors?.toString();
      } else if (errRes?.message) {
        errMsg = errRes?.message;
      } else {
        for (const err in errRes?.errors) {
          errMsg += errRes.errors[err];
        }
      }

      // Track moengage event
      //@ts-ignore
      window?.Moengage?.track_event("rcl_cart_create_booking_failed", {});

      setError(true);
      setErrorMessage(RED_CART_ERROR_MESSAGES.booking_failed + errMsg);
      return error.response;
    } finally {
      setBookingInitiated(false)
    }
  };

  const razorpayPayment = async (bookingData: any, invokedBy: string) => {
    return new Promise((resolve, reject) => {
      if ((bookingData?.pk && bookingData?.orderid) || invokedBy === "membership") {
        setBookingInitiated(true);
        var options: any = {
          key: razorKeyNumber,
          // order_id: bookingData?.orderid,
          image:
            "https://staticcdn.redcliffelabs.com/media/gallary-file/None/442637fd-61f4-445b-9cb1-2df9254fe064.png",
          currency: "INR",
          amount: `${bookingData.amount.receivable_amount * 100}`,
          name: "Redcliffe Labs",
          description: `Credit Towards Redcliffe Labs`, //${bookingData?.customer_name}
          prefill: {
            name: bookingData?.customer_name,
            email: bookingData?.customer_email,
            contact: bookingData?.customer_phonenumber,
          },
          // notes: {
          //   bookingid: bookingData?.pk,
          //   link_type: "web",
          // },
          theme: {
            color: "#0a406b",
          },
          handler: function (razorpaySuccessRes: any) {
            let updatePaymentData: any = {
              paymentid: razorpaySuccessRes?.razorpay_payment_id,
            };
            if (invokedBy === "cart" || invokedBy === "") {
              updatePaymentData.bookingid = bookingData?.pk
            } else if (invokedBy === 'membership') {
              updatePaymentData = {
                ...updatePaymentData,
                ...bookingData?.updateData
              }
            }
            // @ts-ignore
            let updatePaymentRes = fetcher("POST", `payment/order_payment/`, "", updatePaymentData)
            // Track moengage event
            if (invokedBy === 'cart') {
              //@ts-ignore
              window?.Moengage?.track_event("rcl_cart_razorpay_successful", {
                booking_id: bookingData?.pk,
              });
            }
            setBookingInitiated(false);
            resolve({ status: true, res: { ...razorpaySuccessRes } });
          },
          modal: {
            ondismiss: function () {
              // Track moengage event
              if (invokedBy === 'cart') {
                //@ts-ignore
                window?.Moengage?.track_event("rcl_cart_razorpay_failed", {
                  booking_id: bookingData?.pk,
                  status: "dismissed",
                });
              }
              setBookingInitiated(false);
              resolve({ status: false, reason: "razorpay closed" });
            },
          },
        };

        // Modify Data accoring to invokedBy (mainly to handle membership razorpay payment)
        if (invokedBy === '' || invokedBy === 'cart') {
          options.order_id = bookingData?.orderid
          options.notes = {
            bookingid: bookingData?.pk,
            link_type: "web",
          }
        } else if (invokedBy === 'membership') {
          options.notes = bookingData?.notes
        }

        const openRazorpay = () => {
          //@ts-ignore
          var rzp1 = new Razorpay(options);
          rzp1.on("payment.failed", function (razorpayFailureRes: any) {
            console.log("razorpayFailureRes", razorpayFailureRes);
            // Track moengage event
            if (invokedBy === 'cart') {
              //@ts-ignore
              window?.Moengage?.track_event("rcl_cart_razorpay_failed", {
                booking_id: bookingData?.pk,
                status: "no_order_id",
              });
            }
            setBookingInitiated(false);
            resolve({ status: false, reason: "payment failed", err: { ...razorpayFailureRes } });
          });
          rzp1.open();
        }

        //@ts-ignore
        if (window.Razorpay) {
          openRazorpay()
        } else {
          (RED_RAZORPAY.intervalId as any) = setInterval(() => {
            //@ts-ignore
            if (window.Razorpay) {
              openRazorpay();
              clearInterval(RED_RAZORPAY.intervalId);
              RED_RAZORPAY.count = 0;
              RED_RAZORPAY.intervalId = "";
            } else if (RED_RAZORPAY.count > 4) {
              RED_RAZORPAY.count = 0;
              RED_RAZORPAY.intervalId = "";
              // reject(new Error("Razorpay Error"))
              reject("Razorpay Error")
            } else {
              RED_RAZORPAY.count++;
            }
          }, 4000)
        }
      } else {
        // reject(new Error('Order ID error'))
        reject("Order ID error")
      }
    })
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        membersToPackageIds,
        sortedMembersToPackageIds,
        cartInfo,
        uniqueMappedMembersIds,
        collectionDate,
        collectionSlot,
        availableSlots,
        slotLoading,
        userInfo,
        subscriptionInCart,
        couponsData,
        offer,
        bookingInitiated,
        loading,
        error,
        errorMessage,
        upgradePackage,
        addOnPackage,
        isHardCopyAdded,
        editBookingData,
        freePackageBookingData,
        campaignCoupon,
        diagnosticCharge,
        setUpgradePackage,
        setAddOnPackage,
        setCart,
        addPackageToCart,
        addPackagesToMember,
        removePackagesFromMember,
        isExpressSlot,
        addRemoveSubscription,
        removePackageFromCart,
        addMembersToPackage,
        removeMemberFromPackage,
        deleteCart,
        setCollectionDate,
        setCollectionSlot,
        fetchCoupons,
        fetchUserInfo,
        isCouponApplicable,
        isCouponValid,
        applyCoupon,
        applyGiftCard,
        applyReferral,
        applyRedCash,
        applyMemberDiscount,
        deemAsVIP,
        setError,
        setErrorMessage,
        validateDataForBooking,
        resetCart,
        createBooking,
        razorpayPayment,
        addPackagesToCart,
        addRemoveHardCopy,
        initializeCart,
        setEditBookingData,
        setFreePackageBookingData,
        setCampaignCoupon,
        setDiagnosticCharge,
        setSortedMembersToPackageIds
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => React.useContext(CartContext);