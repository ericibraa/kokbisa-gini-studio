# Indeks sumber produksi V2.9D

Gunakan [katalog](V2_9D_PRODUCTION_CATALOG.md) untuk memilih aset dan mengecek batasnya. Indeks ini memudahkan pencarian nama dengan Ctrl+F. Snapshot dari deklarasi TypeScript di `bed1963` mencakup 120 modul di `src/shared`. Nama ekspor mencakup demo, data, helper internal dan komponen siap pakai. Buka tautan berkas untuk tipe props, import dan satuan yang tepat. Saat modul berubah, ikuti kode di branch aktif.

## `src/shared/components`

| Berkas | Ekspor nilai | Tipe eksplisit |
|---|---|---|
| [CreamExplainerCard.tsx](../../../src/shared/components/CreamExplainerCard.tsx) | `TopPillBadge`, `CreamExplainerCard` | — |
| [FloatingCaptions.tsx](../../../src/shared/components/FloatingCaptions.tsx) | `FloatingCaptions` | `SpeakerCaptionToken` |
| [Season2Overlays.tsx](../../../src/shared/components/Season2Overlays.tsx) | `PhoneChatOverlay`, `HookBannerOverlay`, `SeriesBadge`, `DayCounterCard`, `TimeSkipCard`, `CliffhangerEndCard`, `ClockHUD`, `ExcelErrorOverlay`, `QuoteCard`, `EndCreditsCard`, `Season3TeaserCard`, `HandoverChecklistOverlay` | `PhoneChatMessage`, `HandoverChecklistItem` |
| [Season3Overlays.tsx](../../../src/shared/components/Season3Overlays.tsx) | `Season3Badge`, `S3HookHeadline`, `ProposalSlideOverlay`, `TenderScoreCard`, `EmailOverlay`, `Season4TeaserCard` | — |
| [SpesialWeekendCover.tsx](../../../src/shared/components/SpesialWeekendCover.tsx) | `SpesialWeekendCover` | — |
| [ThumbnailFrame.tsx](../../../src/shared/components/ThumbnailFrame.tsx) | `ThumbnailFrame` | `ThumbnailFrameProps` |
| [TutupBukuThumbnail.tsx](../../../src/shared/components/TutupBukuThumbnail.tsx) | `TutupBukuThumbnail` | — |

## `src/shared/lib`

| Berkas | Ekspor nilai | Tipe eksplisit |
|---|---|---|
| [fonts.ts](../../../src/shared/lib/fonts.ts) | `displayFont`, `bodyFont`, `monoFont` | — |
| [viewport.ts](../../../src/shared/lib/viewport.ts) | `FullMovieContext`, `useViewport` | — |

## `src/shared/three`

| Berkas | Ekspor nilai | Tipe eksplisit |
|---|---|---|
| [AllCastPolishPreview.tsx](../../../src/shared/three/AllCastPolishPreview.tsx) | `AllCastPolishPreview` | `CastCharacterKey`, `CastPreviewAngle`, `AllCastPolishPreviewProps` |
| [BrandCastSheetS3.tsx](../../../src/shared/three/BrandCastSheetS3.tsx) | `BrandCastLineupS3`, `BrandCastCardS3` | `BrandCastMember` |
| [CastReview.tsx](../../../src/shared/three/CastReview.tsx) | `CastReview` | — |
| [CharacterDetails.tsx](../../../src/shared/three/CharacterDetails.tsx) | `IjalKnit`, `FlannelDetails`, `cupRotation`, `CupGrip` | `Outfit`, `BodyActing` |
| [ClayCharacterPrimitives.tsx](../../../src/shared/three/ClayCharacterPrimitives.tsx) | `useClayIdleMotion`, `ClayMouth3D`, `ClaySneakerMesh3D`, `ClayLegsAndShoes3D`, `ClayArm3D`, `ClayLanyardBadge3D`, `ClayHelmet3D`, `computeHelmetPutOnArms`, `computeHelmetPutOnTransform` | `MouthPreset`, `ArmJointConfig` |
| [ClaySculptHelpers.tsx](../../../src/shared/three/ClaySculptHelpers.tsx) | `evalHeadSurface`, `projectCurveOntoHead`, `buildTaperedTubeGeometry`, `TaperedClayCurve3D`, `ClayRibbedBand3D`, `ClaySculptedHand3D`, `ClaySurfaceBrow3D`, `buildBarrelTorsoGeometry`, `ClayEyelidCap3D` | `HeadEllipsoid`, `SurfaceSample` |
| [DimasPremium.tsx](../../../src/shared/three/DimasPremium.tsx) | `DimasBody`, `DimasTrim`, `DimasCup`, `DimasHair`, `DimasFace` | `DimasFeeling` |
| [DimasPreview.tsx](../../../src/shared/three/DimasPreview.tsx) | `dimasFrames`, `DimasPreview` | — |
| [FemaleClayRig.tsx](../../../src/shared/three/FemaleClayRig.tsx) | `SculptedLocks`, `surface`, `sides`, `Clay`, `hairShell`, `FemaleClayRig` | `FemaleProfile`, `FemaleActing` |
| [GaitPreview.tsx](../../../src/shared/three/GaitPreview.tsx) | `GaitPreview` | — |
| [IjalCharacter3D.tsx](../../../src/shared/three/IjalCharacter3D.tsx) | `SculptedBackpack3D`, `IjalCharacter3D` | `IjalExpression`, `QnaGestureKind`, `SelfieGestureKind`, `IjalPose`, `IjalCharacterProps` |
| [IjalFinish.tsx](../../../src/shared/three/IjalFinish.tsx) | `Pebble`, `ClayFace`, `HairCap`, `Fringe`, `Expression`, `Hoodie` | `Feeling` |
| [IjalHeadPreview.tsx](../../../src/shared/three/IjalHeadPreview.tsx) | `headFrames`, `classicReviewPose`, `IjalHeadPreview` | — |
| [IjalHeadStudies.tsx](../../../src/shared/three/IjalHeadStudies.tsx) | `StudyEyes`, `StudyHair` | `HeadStudy` |
| [IjalOrganicBody.tsx](../../../src/shared/three/IjalOrganicBody.tsx) | `IjalOrganicHem`, `SkinnedClayBody`, `IjalOrganicBody` | — |
| [IjalOrganicPreview.tsx](../../../src/shared/three/IjalOrganicPreview.tsx) | `organicPreviewFrames`, `IjalOrganicPreview` | — |
| [IjalPolishCompare.tsx](../../../src/shared/three/IjalPolishCompare.tsx) | `IjalPolishCompare` | `IjalCompareAngle`, `IjalCompareVersion`, `IjalPolishCompareProps` |
| [IjalPolishPreview.tsx](../../../src/shared/three/IjalPolishPreview.tsx) | `polishFrames`, `IjalPolishPreview` | — |
| [IjalPreview.tsx](../../../src/shared/three/IjalPreview.tsx) | `IjalPreview` | — |
| [IjalTwoBlock.tsx](../../../src/shared/three/IjalTwoBlock.tsx) | `IjalTwoBlock` | — |
| [IjalTwoBlockPreview.tsx](../../../src/shared/three/IjalTwoBlockPreview.tsx) | `twoBlockFrames`, `IjalTwoBlockPreview` | — |
| [LolePremium.tsx](../../../src/shared/three/LolePremium.tsx) | `LoleBody`, `LoleTrim`, `LoleCheeks`, `LoleHair`, `LoleFace` | `LoleFeeling` |
| [LolePreview.tsx](../../../src/shared/three/LolePreview.tsx) | `loleFrames`, `fringeFrames`, `LolePreview`, `LoleFringePreview` | — |
| [MiraCharacter3D.tsx](../../../src/shared/three/MiraCharacter3D.tsx) | `MiraCharacter3D` | — |
| [MotionPreview.tsx](../../../src/shared/three/MotionPreview.tsx) | `MotionPreview` | — |
| [MotionProps.tsx](../../../src/shared/three/MotionProps.tsx) | `Stool`, `Palm`, `Tumbler` | — |
| [OfficeBasePreview.tsx](../../../src/shared/three/OfficeBasePreview.tsx) | `OfficeMeetingBasePreview`, `OfficeDeskTensePreview` | — |
| [OfficeCharacters3D.tsx](../../../src/shared/three/OfficeCharacters3D.tsx) | `LoleCharacter3D`, `PakHendraCharacter3D`, `RakaCharacter3D`, `OfficeExtraCharacter3D`, `DirekturBackCharacter3D`, `BuSintaCharacter3D`, `MasDimasCharacter3D` | `LoleExpression`, `LolePose`, `PakHendraExpression`, `PakHendraPose`, `RakaExpression`, `RakaPose`, `LoleGesture`, `BuSintaExpression`, `BuSintaPose`, `MasDimasExpression`, `MasDimasPose` |
| [OfficeContrastPreview.tsx](../../../src/shared/three/OfficeContrastPreview.tsx) | `OfficeContrastPreview` | `OfficeContrastMode`, `OfficeContrastPreviewProps` |
| [RakaPremium.tsx](../../../src/shared/three/RakaPremium.tsx) | `RakaBody`, `RakaTrim`, `RakaHair`, `RakaFace` | `RakaFeeling` |
| [RakaPreview.tsx](../../../src/shared/three/RakaPreview.tsx) | `rakaFrames`, `LoleLock`, `RakaPreview` | — |
| [SariCharacter3D.tsx](../../../src/shared/three/SariCharacter3D.tsx) | `SariCharacter3D` | — |
| [SariReview.tsx](../../../src/shared/three/SariReview.tsx) | `SariReview` | — |
| [SelfiePovCamera.tsx](../../../src/shared/three/SelfiePovCamera.tsx) | `SelfiePovCamera` | `SelfiePovCameraProps` |
| [SponsorSleeveTexture.tsx](../../../src/shared/three/SponsorSleeveTexture.tsx) | `useCoffeeSleeveTexture` | — |
| [StudioBase3D.tsx](../../../src/shared/three/StudioBase3D.tsx) | `StudioCanvas3D`, `CameraRig`, `CinematicCameraRig`, `ThreePointLighting3D`, `RoundedBoxMesh`, `useCanvasTexture`, `useKnitFabricBumpTexture`, `useWoodGrainTexture`, `useStonePavingBumpTexture`, `useSkyGradientTexture`, `useSunsetSkyGradientTexture`, `useParkingSignTexture`, `useLaptopUiTexture`, `usePresentationBoardTexture`, `useResignationLetterTexture`, `ResignationLetterProp3D`, `FlannelPlaidStubCheck`, `useFlannelPlaidTexture`, `CozyLighting`, `CozyRoomBackdrop3D`, `SteamPuffs3D`, `WhistleRings3D`, `PovArmHand3D` | `CameraPresetName`, `LightingMood` |
| [WeekendHighlightBanner.tsx](../../../src/shared/three/WeekendHighlightBanner.tsx) | `WeekendHighlightBanner` | — |
| [castBlocking.ts](../../../src/shared/three/castBlocking.ts) | `castFrames`, `wristReach`, `approach`, `exchange`, `contactActor`, `contactHand`, `passPoint` | — |
| [clayEyes.ts](../../../src/shared/three/clayEyes.ts) | `iris`, `eyelids` | — |
| [claySpeech.ts](../../../src/shared/three/claySpeech.ts) | `speechPatch`, `shapeSpeech` | `MouthShape` |
| [gait.ts](../../../src/shared/three/gait.ts) | `loadPelvis` | `GaitLeg` |
| [ijalBlocking.ts](../../../src/shared/three/ijalBlocking.ts) | `soleY`, `stance`, `reach`, `tableY`, `blocking`, `levelShoe`, `strideHeight`, `diningStance` | `Stance` |
| [motion.ts](../../../src/shared/three/motion.ts) | `gesture`, `beat`, `wristReach`, `motionTrack`, `reaction`, `carry`, `reach`, `pickup`, `handoff` | `MotionPose` |
| [motionStudy.ts](../../../src/shared/three/motionStudy.ts) | `motionFrames`, `sariPath`, `miraPath`, `ijalPath`, `lolePath`, `dimasPath`, `rakaPath`, `tableMark`, `transfer`, `gaitFrames`, `gaitStudy` | — |
| [productionCast.ts](../../../src/shared/three/productionCast.ts) | `productionCast` | `CastVersion` |
| [sariBlocking.ts](../../../src/shared/three/sariBlocking.ts) | `lowSeatStance`, `sariMotion`, `stool`, `duoStage` | — |
| [useStudioFastPreview.ts](../../../src/shared/three/useStudioFastPreview.ts) | `useStudioFastPreview` | — |

## `src/shared/three/population`

| Berkas | Ekspor nilai | Tipe eksplisit |
|---|---|---|
| [Extra.tsx](../../../src/shared/three/population/Extra.tsx) | `Extra`, `Population` | — |
| [Faces.tsx](../../../src/shared/three/population/Faces.tsx) | `Ball`, `Head` | — |
| [StaffedSale.tsx](../../../src/shared/three/population/StaffedSale.tsx) | `StaffedSale` | — |
| [schedule.ts](../../../src/shared/three/population/schedule.ts) | `catalog`, `visible`, `resident`, `morning`, `acting`, `service`, `broom`, `armPose`, `legPose` | `Person`, `Location`, `Task`, `Cue`, `Crowd`, `Acting` |

## `src/shared/three/sets`

| Berkas | Ekspor nilai | Tipe eksplisit |
|---|---|---|
| [BedroomSet3D.tsx](../../../src/shared/three/sets/BedroomSet3D.tsx) | `BedroomSet3D` | `BedroomLightingPreset` |
| [MeetingRoomSet3D.tsx](../../../src/shared/three/sets/MeetingRoomSet3D.tsx) | `ClayBotanicalPlant3D`, `OfficeRollingChair3D`, `ClayLaptop3D`, `MeetingRoomSet` | — |
| [NeighborhoodStreetSet3D.tsx](../../../src/shared/three/sets/NeighborhoodStreetSet3D.tsx) | `useStreetKit`, `RoadSegment`, `SidewalkSegment`, `StreetSign`, `StreetFacade`, `StreetBench`, `StreetLamp`, `Planter`, `NeighborhoodStreetSet3D` | — |
| [OfficeDeskSet3D.tsx](../../../src/shared/three/sets/OfficeDeskSet3D.tsx) | `DesktopMonitor3D`, `OfficeDeskSet` | — |
| [OfficeExteriorStreetSet3D.tsx](../../../src/shared/three/sets/OfficeExteriorStreetSet3D.tsx) | `ClayMotorScooter3D`, `OfficeExteriorStreetSet` | `OfficeExteriorStreetSetProps` |
| [ParkingLotSet3D.tsx](../../../src/shared/three/sets/ParkingLotSet3D.tsx) | `ParkingLotSet` | `ParkingLotSetProps` |
| [neighborhood.ts](../../../src/shared/three/sets/neighborhood.ts) | `streetLayouts`, `streetPalette`, `streetAnchors` | `Placement`, `StreetLayout`, `StreetPalette`, `StreetProps` |

## `src/shared/three/sets/interiors`

| Berkas | Ekspor nilai | Tipe eksplisit |
|---|---|---|
| [Furnishings.tsx](../../../src/shared/three/sets/interiors/Furnishings.tsx) | `jade`, `mango`, `chili`, `wood`, `milk`, `Table`, `Woven`, `Lounge`, `Bedroom`, `Kitchen` | — |
| [Interactions.tsx](../../../src/shared/three/sets/interiors/Interactions.tsx) | `Meal`, `Sale` | — |
| [Rooms.tsx](../../../src/shared/three/sets/interiors/Rooms.tsx) | `RoomLight`, `Floor`, `Window`, `Door`, `Home`, `checkout`, `Market` | `Cut` |
| [blocking.ts](../../../src/shared/three/sets/interiors/blocking.ts) | `homeOrigin`, `marketLot`, `rooms`, `dining`, `frames`, `enter`, `throughRoom`, `bedroomExit`, `shopEntry`, `evening`, `shoulderAt`, `skewerArm`, `leaf`, `push`, `breakfast` | — |

## `src/shared/three/sets/lane`

| Berkas | Ekspor nilai | Tipe eksplisit |
|---|---|---|
| [Bicycle.tsx](../../../src/shared/three/sets/lane/Bicycle.tsx) | `pedalPose`, `Bicycle` | — |
| [ClayAnimal.tsx](../../../src/shared/three/sets/lane/ClayAnimal.tsx) | `ClayAnimal` | — |
| [Commons.tsx](../../../src/shared/three/sets/lane/Commons.tsx) | `Row`, `Sign`, `Roof`, `MarketApron`, `Courtyard`, `Commons` | — |
| [Daylight.tsx](../../../src/shared/three/sets/lane/Daylight.tsx) | `daylight`, `ShadowFocus`, `Sunlight` | `Daytime` |
| [Frontage.tsx](../../../src/shared/three/sets/lane/Frontage.tsx) | `Gable`, `Balcony`, `Plot`, `Frontage` | — |
| [Frontages.tsx](../../../src/shared/three/sets/lane/Frontages.tsx) | `TerraceHouse`, `CornerShop`, `Veranda` | — |
| [Gardener.tsx](../../../src/shared/three/sets/lane/Gardener.tsx) | `Gardener` | — |
| [NeighborLane.tsx](../../../src/shared/three/sets/lane/NeighborLane.tsx) | `Badminton`, `NeighborLane` | — |
| [Neighborhood.tsx](../../../src/shared/three/sets/lane/Neighborhood.tsx) | `Neighborhood` | `Area` |
| [Packaging.tsx](../../../src/shared/three/sets/lane/Packaging.tsx) | `DetailedPackaging`, `BottleWrap` | — |
| [Residents.tsx](../../../src/shared/three/sets/lane/Residents.tsx) | `Residents`, `ResidentActivity` | `ResidentCue` |
| [ServiceBay.tsx](../../../src/shared/three/sets/lane/ServiceBay.tsx) | `Tea`, `Banknote`, `ServiceBay` | — |
| [Shopkeeper.tsx](../../../src/shared/three/sets/lane/Shopkeeper.tsx) | `Shopkeeper` | — |
| [StreetLife.tsx](../../../src/shared/three/sets/lane/StreetLife.tsx) | `StreetLife` | — |
| [Surfaces.tsx](../../../src/shared/three/sets/lane/Surfaces.tsx) | `MiniatureSet`, `Pavers` | — |
| [Warung.tsx](../../../src/shared/three/sets/lane/Warung.tsx) | `WarungActivity` | — |
| [commonsMap.ts](../../../src/shared/three/sets/lane/commonsMap.ts) | `road`, `commonsLots`, `links`, `cuts`, `worldFrames`, `travelTime`, `paths`, `travel`, `cycle`, `errand` | — |
| [livingMap.ts](../../../src/shared/three/sets/lane/livingMap.ts) | `sideStreet`, `stops`, `shopping`, `morningRide`, `returnWalk`, `alleyWalk`, `tabby`, `bantam`, `animalPose`, `neighborhoodWalk` | `AnimalRoute` |
| [map.ts](../../../src/shared/three/sets/lane/map.ts) | `lots`, `anchor`, `lane`, `marks`, `views`, `lifeLots`, `lifeMarks` | `Lot` |
| [mobility.ts](../../../src/shared/three/sets/lane/mobility.ts) | `populated`, `routePose`, `crossing`, `marketWalk`, `schoolRun`, `tireRadius`, `ridePose` | `Density`, `Actor`, `Visibility`, `Route`, `Ride` |
| [quality.ts](../../../src/shared/three/sets/lane/quality.ts) | `profiles` | `QualityProfile` |
| [trade.ts](../../../src/shared/three/sets/lane/trade.ts) | `clock`, `morningSale`, `counterTop`, `mix`, `shift`, `salePose` | `Cue`, `Sale`, `TradePose` |

## `src/shared/three/sets/locations`

| Berkas | Ekspor nilai | Tipe eksplisit |
|---|---|---|
| [Bakery.tsx](../../../src/shared/three/sets/locations/Bakery.tsx) | `Bakery` | — |
| [Clay.tsx](../../../src/shared/three/sets/locations/Clay.tsx) | `range`, `sides`, `ivory`, `iron`, `teak`, `ClayLibrary`, `Form`, `Contact`, `Glazing`, `GardenPot`, `Tree`, `Backdrop` | `Finish` |
| [Courtyard.tsx](../../../src/shared/three/sets/locations/Courtyard.tsx) | `Courtyard`, `CourtyardHouse` | — |
| [LocationSet.tsx](../../../src/shared/three/sets/locations/LocationSet.tsx) | `LocationSet` | `Location` |
| [TransitShelter.tsx](../../../src/shared/three/sets/locations/TransitShelter.tsx) | `TransitShelter` | — |

## `src/shared/three/universe`

| Berkas | Ekspor nilai | Tipe eksplisit |
|---|---|---|
| [ActingPreview.tsx](../../../src/shared/three/universe/ActingPreview.tsx) | `ActingPreview` | — |
| [CommonsPreview.tsx](../../../src/shared/three/universe/CommonsPreview.tsx) | `CommonsPreview` | — |
| [Interiors.tsx](../../../src/shared/three/universe/Interiors.tsx) | `Interiors` | — |
| [LanePreview.tsx](../../../src/shared/three/universe/LanePreview.tsx) | `LanePreview` | — |
| [LifePreview.tsx](../../../src/shared/three/universe/LifePreview.tsx) | `LifePreview` | — |
| [LivingKampung.tsx](../../../src/shared/three/universe/LivingKampung.tsx) | `livingFrames`, `LivingKampung` | — |
| [LocationPilot.tsx](../../../src/shared/three/universe/LocationPilot.tsx) | `locationShots`, `LocationPilot` | — |
| [LocationPreview.tsx](../../../src/shared/three/universe/LocationPreview.tsx) | `LocationPreview` | — |
| [MeetingPreview.tsx](../../../src/shared/three/universe/MeetingPreview.tsx) | `MeetingPreview` | — |
| [MiniatureLens.tsx](../../../src/shared/three/universe/MiniatureLens.tsx) | `MiniatureLens` | — |
| [MobilityPreview.tsx](../../../src/shared/three/universe/MobilityPreview.tsx) | `mobilitySchema`, `MobilityPreview` | — |
| [PilotPerformers.tsx](../../../src/shared/three/universe/PilotPerformers.tsx) | `PilotPerformers` | — |
| [PopulationPreview.tsx](../../../src/shared/three/universe/PopulationPreview.tsx) | `populationSchema`, `PopulationPreview` | — |
| [ShotCamera.tsx](../../../src/shared/three/universe/ShotCamera.tsx) | `resolveShot`, `ShotCamera` | `Point`, `Shot` |
| [StreetPilot.tsx](../../../src/shared/three/universe/StreetPilot.tsx) | `StreetPilot` | — |
| [StreetPreview.tsx](../../../src/shared/three/universe/StreetPreview.tsx) | `StreetPreview` | — |
| [VisualPolish.tsx](../../../src/shared/three/universe/VisualPolish.tsx) | `visualSchema`, `visualDuration`, `VisualPolish` | — |
| [WarungPreview.tsx](../../../src/shared/three/universe/WarungPreview.tsx) | `WarungPreview` | — |
| [acting.ts](../../../src/shared/three/universe/acting.ts) | `beat`, `arrival`, `greetingArm`, `coffeeToast`, `ijalActing`, `loleActing` | — |
| [blocking.ts](../../../src/shared/three/universe/blocking.ts) | `progress`, `walkToStop`, `planSteps`, `footLock` | — |
| [leaveHome.ts](../../../src/shared/three/universe/leaveHome.ts) | `leaveHome` | — |
| [pilotMotion.ts](../../../src/shared/three/universe/pilotMotion.ts) | `pilotAnchors`, `stopFrame`, `approach` | — |

## Nama bunyi yang dirujuk kode

Dikelompokkan menurut satu contoh pemanggil per nama di `src`. Cari di berkas lalu ikuti variabel sumber sampai `staticFile`. Slug pemanggil dan pemilik WAV bisa berbeda. Pertahankan tanda hubung atau garis bawah. Awalan dinamis seperti `sfx_laugh_` perlu sufiks. Ini hasil penelusuran nama literal berawalan sfx atau bgm dalam TS/TSX, sehingga file foley, take VO dan nama yang dibangun saat runtime perlu diperiksa terpisah. Ketersediaan media lokal dan hak pakai tidak tersirat.

| Contoh pemanggil | Nama yang bisa dicari |
|---|---|
| [src/episodes/dunia-ijal-mulai-dari-nol-p1/Video.tsx](../../../src/episodes/dunia-ijal-mulai-dari-nol-p1/Video.tsx) | `sfx_laugh_` |
| [src/episodes/ep01-kue-putu/Video.tsx](../../../src/episodes/ep01-kue-putu/Video.tsx) | `bgm-cozy-marimba` |
| [src/episodes/ep01-kue-putu/scenes/Scene01Hook.tsx](../../../src/episodes/ep01-kue-putu/scenes/Scene01Hook.tsx) | `sfx-putu-whistle`, `sfx-steam-hiss` |
| [src/episodes/ep01-kue-putu/scenes/Scene02Bahan.tsx](../../../src/episodes/ep01-kue-putu/scenes/Scene02Bahan.tsx) | `sfx-pop`, `sfx-whoosh` |
| [src/episodes/ep01-kue-putu/scenes/Scene05Matang.tsx](../../../src/episodes/ep01-kue-putu/scenes/Scene05Matang.tsx) | `sfx-sprinkle` |
| [src/episodes/ep01-kue-putu/scenes/Scene06Closing.tsx](../../../src/episodes/ep01-kue-putu/scenes/Scene06Closing.tsx) | `sfx-chime-win` |
| [src/episodes/ep02-tidak-tidur-3-hari/scenes/Scene01Hook.tsx](../../../src/episodes/ep02-tidak-tidur-3-hari/scenes/Scene01Hook.tsx) | `sfx-clock-tick`, `sfx-typing` |
| [src/episodes/ep02-tidak-tidur-3-hari/scenes/Scene03Day2.tsx](../../../src/episodes/ep02-tidak-tidur-3-hari/scenes/Scene03Day2.tsx) | `sfx-glitch-drop` |
| [src/episodes/ep02-tidak-tidur-3-hari/scenes/Scene05Day3.tsx](../../../src/episodes/ep02-tidak-tidur-3-hari/scenes/Scene05Day3.tsx) | `sfx-eerie-drone` |
| [src/episodes/igstory-hari-ibu-ijal/Video.tsx](../../../src/episodes/igstory-hari-ibu-ijal/Video.tsx) | `sfx_phone_vibrate`, `sfx_soft_backspace`, `sfx_soft_send_pop`, `sfx_soft_tap` |
| [src/episodes/kar01-pujian-mahal/Video.tsx](../../../src/episodes/kar01-pujian-mahal/Video.tsx) | `bgm-lofi-upbeat`, `sfx-boom-heartbeat` |
| [src/episodes/kar01-pujian-mahal/scenes/Scene01Hook.tsx](../../../src/episodes/kar01-pujian-mahal/scenes/Scene01Hook.tsx) | `sfx-sparkle` |
| [src/episodes/kar01-pujian-mahal/scenes/Scene02Pujian.tsx](../../../src/episodes/kar01-pujian-mahal/scenes/Scene02Pujian.tsx) | `sfx-applause` |
| [src/episodes/kar01-pujian-mahal/scenes/Scene03Janji.tsx](../../../src/episodes/kar01-pujian-mahal/scenes/Scene03Janji.tsx) | `sfx-ding` |
| [src/episodes/kar01-pujian-mahal/scenes/Scene04Meja.tsx](../../../src/episodes/kar01-pujian-mahal/scenes/Scene04Meja.tsx) | `sfx-chair-roll` |
| [src/episodes/kar01-pujian-mahal/scenes/Scene05Lole.tsx](../../../src/episodes/kar01-pujian-mahal/scenes/Scene05Lole.tsx) | `sfx-coffee-sip` |
| [src/episodes/kar01-pujian-mahal/scenes/Scene06Cliffhanger.tsx](../../../src/episodes/kar01-pujian-mahal/scenes/Scene06Cliffhanger.tsx) | `sfx-low-drone` |
| [src/episodes/kar02-lembur-janji/EndCard.tsx](../../../src/episodes/kar02-lembur-janji/EndCard.tsx) | `sfx-endcard-impact` |
| [src/episodes/kar02-lembur-janji/scenes/Scene03Hendra.tsx](../../../src/episodes/kar02-lembur-janji/scenes/Scene03Hendra.tsx) | `sfx-notif-ting` |
| [src/episodes/kar02-lembur-janji/scenes/Scene06ARakaLaptop.tsx](../../../src/episodes/kar02-lembur-janji/scenes/Scene06ARakaLaptop.tsx) | `sfx-mouse-click` |
| [src/episodes/kar02-lembur-janji/scenes/Scene06BShockCut.tsx](../../../src/episodes/kar02-lembur-janji/scenes/Scene06BShockCut.tsx) | `sfx-dug-tinnitus` |
| [src/episodes/kar03-berhenti-rajin/scenes/Scene01Realization.tsx](../../../src/episodes/kar03-berhenti-rajin/scenes/Scene01Realization.tsx) | `sfx-hook-bass`, `sfx-laptop-close` |
| [src/episodes/kar03-berhenti-rajin/scenes/Scene02BatasJam.tsx](../../../src/episodes/kar03-berhenti-rajin/scenes/Scene02BatasJam.tsx) | `sfx-clock-1700`, `sfx-dnd-toggle` |
| [src/episodes/kar03-berhenti-rajin/scenes/Scene04Bukti.tsx](../../../src/episodes/kar03-berhenti-rajin/scenes/Scene04Bukti.tsx) | `sfx-evidence-hit` |
| [src/episodes/kar03-berhenti-rajin/scenes/Scene06Ending.tsx](../../../src/episodes/kar03-berhenti-rajin/scenes/Scene06Ending.tsx) | `sfx-msg-send-pop` |
| [src/episodes/kar04-bom-waktu/Video.tsx](../../../src/episodes/kar04-bom-waktu/Video.tsx) | `bgm_office_chill`, `bgm_tension_build` |
| [src/episodes/kar04-bom-waktu/scenes/Scene01Hook.tsx](../../../src/episodes/kar04-bom-waktu/scenes/Scene01Hook.tsx) | `sfx_wa_ting`, `sfx_whoosh_cut` |
| [src/episodes/kar04-bom-waktu/scenes/Scene03ZoomMeledak.tsx](../../../src/episodes/kar04-bom-waktu/scenes/Scene03ZoomMeledak.tsx) | `sfx_zoom_leave` |
| [src/episodes/kar04-bom-waktu/scenes/Scene05JebakanMeeting.tsx](../../../src/episodes/kar04-bom-waktu/scenes/Scene05JebakanMeeting.tsx) | `sfx_bass_drop`, `sfx_table_slam` |
| [src/episodes/kar05-ijal-bersuara/Video.tsx](../../../src/episodes/kar05-ijal-bersuara/Video.tsx) | `bgm_outro_elegant`, `sfx_room_tension` |
| [src/episodes/kar05-ijal-bersuara/scenes/PostCreditExitScene.tsx](../../../src/episodes/kar05-ijal-bersuara/scenes/PostCreditExitScene.tsx) | `sfx_footsteps_paving`, `sfx_glass_door_push`, `sfx_outdoor_breeze_city`, `sfx_sigh_relief` |
| [src/episodes/kar05-ijal-bersuara/scenes/Scene02MembongkarSistem.tsx](../../../src/episodes/kar05-ijal-bersuara/scenes/Scene02MembongkarSistem.tsx) | `sfx_ui_pop` |
| [src/episodes/kar05-ijal-bersuara/scenes/Scene03CounterOffer.tsx](../../../src/episodes/kar05-ijal-bersuara/scenes/Scene03CounterOffer.tsx) | `sfx_ding_ironic` |
| [src/episodes/kar05-ijal-bersuara/scenes/Scene04MicDropResign.tsx](../../../src/episodes/kar05-ijal-bersuara/scenes/Scene04MicDropResign.tsx) | `sfx_footsteps_calm`, `sfx_paper_slide` |
| [src/episodes/promo-yt-full-story/PromoYTFullStory.tsx](../../../src/episodes/promo-yt-full-story/PromoYTFullStory.tsx) | `bgm_chill_afternoon` |
| [src/episodes/reels-ijal-qna/Video.tsx](../../../src/episodes/reels-ijal-qna/Video.tsx) | `bgm_lofi_chill`, `sfx_record_start`, `sfx_record_stop`, `sfx_tripod_adjust` |
| [src/episodes/s2-blooper-tim39-parkiran/data.ts](../../../src/episodes/s2-blooper-tim39-parkiran/data.ts) | `bgm_comedy_action`, `sfx_bonk`, `sfx_cricket`, `sfx_helmet_buckle`, `sfx_outdoor_breeze_evening`, `sfx_pan_clank`, `sfx_record_scratch`, `sfx_tripod_thud` |
| [src/episodes/s2-ep01-one-month-notice/Video.tsx](../../../src/episodes/s2-ep01-one-month-notice/Video.tsx) | `bgm_morning_optimistic` |
| [src/episodes/s2-ep01-one-month-notice/scenes/Scene00ColdOpen.tsx](../../../src/episodes/s2-ep01-one-month-notice/scenes/Scene00ColdOpen.tsx) | `sfx_wa_incoming` |
| [src/episodes/s2-ep01-one-month-notice/scenes/Scene03KantorSiang.tsx](../../../src/episodes/s2-ep01-one-month-notice/scenes/Scene03KantorSiang.tsx) | `sfx_wa_outgoing` |
| [src/episodes/s2-ep02-cuti-rasa-kerja/Video.tsx](../../../src/episodes/s2-ep02-cuti-rasa-kerja/Video.tsx) | `sfx_office_ambience` |
| [src/episodes/s2-ep02-cuti-rasa-kerja/scenes/Scene01MejaKerjaVlookup.tsx](../../../src/episodes/s2-ep02-cuti-rasa-kerja/scenes/Scene01MejaKerjaVlookup.tsx) | `sfx_error_beep` |
| [src/episodes/s2-ep02-cuti-rasa-kerja/scenes/Scene03CutiKasur.tsx](../../../src/episodes/s2-ep02-cuti-rasa-kerja/scenes/Scene03CutiKasur.tsx) | `sfx_keyboard_panic` |
| [src/episodes/s2-ep03-seni-pulang-teng-go/Video.tsx](../../../src/episodes/s2-ep03-seni-pulang-teng-go/Video.tsx) | `bgm_reflective_sunset` |
| [src/episodes/s2-ep03-seni-pulang-teng-go/scenes/Scene00KlarifikasiSabotase.tsx](../../../src/episodes/s2-ep03-seni-pulang-teng-go/scenes/Scene00KlarifikasiSabotase.tsx) | `sfx_mouse_click` |
| [src/episodes/s2-ep03-seni-pulang-teng-go/scenes/Scene01PulangTengGo.tsx](../../../src/episodes/s2-ep03-seni-pulang-teng-go/scenes/Scene01PulangTengGo.tsx) | `sfx_clock_tick` |
| [src/episodes/s2-ep04-drama-paklaring/scenes/Scene01RuangHRD.tsx](../../../src/episodes/s2-ep04-drama-paklaring/scenes/Scene01RuangHRD.tsx) | `sfx_hook_tension_sting` |
| [src/episodes/s2-ep05-hari-terakhir/Video.tsx](../../../src/episodes/s2-ep05-hari-terakhir/Video.tsx) | `bgm_outro_warm` |
| [src/episodes/s2-ep05-hari-terakhir/scenes/Scene03KeluarKantor.tsx](../../../src/episodes/s2-ep05-hari-terakhir/scenes/Scene03KeluarKantor.tsx) | `sfx_motor_start` |
| [src/episodes/s2-ep05-hari-terakhir/scenes/Scene05PostCredit.tsx](../../../src/episodes/s2-ep05-hari-terakhir/scenes/Scene05PostCredit.tsx) | `sfx_door_open` |
| [src/episodes/s2-weekend-ep01-rotasi-it/scenes/Scene03EfekDomino.tsx](../../../src/episodes/s2-weekend-ep01-rotasi-it/scenes/Scene03EfekDomino.tsx) | `sfx_blackout_down` |
| [src/episodes/s2-weekend-ep01-rotasi-it/scenes/Scene04BalikDanPunchline.tsx](../../../src/episodes/s2-weekend-ep01-rotasi-it/scenes/Scene04BalikDanPunchline.tsx) | `sfx_censor_beep`, `sfx_ding_success` |
| [src/episodes/s3-ep02-culture-shock-wa-malam/scenes/Scene03WaMalamCliffhanger.tsx](../../../src/episodes/s3-ep02-culture-shock-wa-malam/scenes/Scene03WaMalamCliffhanger.tsx) | `sfx_camera_shutter` |
| [src/episodes/s3-ep03-giliran-lole-pengakuan-raka/scenes/Scene01LemburKantorLama.tsx](../../../src/episodes/s3-ep03-giliran-lole-pengakuan-raka/scenes/Scene01LemburKantorLama.tsx) | `sfx_door_shut` |
| [src/episodes/s3-ep03-giliran-lole-pengakuan-raka/scenes/Scene02LoleCurhatIjal.tsx](../../../src/episodes/s3-ep03-giliran-lole-pengakuan-raka/scenes/Scene02LoleCurhatIjal.tsx) | `sfx_phone_ring` |
| [src/episodes/s3-ep04-hari-penentuan-tender/scenes/Scene03RakaMeledakCliffhanger.tsx](../../../src/episodes/s3-ep04-hari-penentuan-tender/scenes/Scene03RakaMeledakCliffhanger.tsx) | `sfx_chair_scrape`, `sfx_heartbeat` |
| [src/episodes/story-ijal-qna/StoryIjalQna.tsx](../../../src/episodes/story-ijal-qna/StoryIjalQna.tsx) | `bgm_night_lofi` |
| [src/episodes/sw03-admin-gudang/scenes/Scene01Hook.tsx](../../../src/episodes/sw03-admin-gudang/scenes/Scene01Hook.tsx) | `sfx_box_thud`, `sfx_footstep_concrete` |
| [src/episodes/sw03-admin-gudang/scenes/Scene02HariAwal.tsx](../../../src/episodes/sw03-admin-gudang/scenes/Scene02HariAwal.tsx) | `sfx_tape_zip` |
| [src/episodes/sw03-admin-gudang/scenes/Scene03PelanRapi.tsx](../../../src/episodes/sw03-admin-gudang/scenes/Scene03PelanRapi.tsx) | `sfx_barcode_scan` |
