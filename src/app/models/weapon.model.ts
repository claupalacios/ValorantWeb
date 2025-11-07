export interface Weapon {
  uuid: string;
  displayName: string;
  category: string;
  displayIcon: string;
  weaponStats: WeaponStats | null;
  shopData: ShopData | null;
  skins: Skin[];
}

export interface WeaponStats {
  fireRate: number;
  magazineSize: number;
  reloadTimeSeconds: number;
  damageRanges: DamageRange[];
}

export interface DamageRange {
  rangeStartMeters: number;
  rangeEndMeters: number;
  headDamage: number;
  bodyDamage: number;
  legDamage: number;
}

export interface ShopData {
  cost: number;
  category: string;
}

export interface Skin {
  uuid: string;
  displayName: string;
  displayIcon: string;
}
