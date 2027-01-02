import { TutupBukuFinaleThumbnail } from "./episodes/s4-ep05-tutup-buku/Thumbnail";
import { SatuKeluargaThumbnail } from "./episodes/s4-ep04-satu-keluarga/Thumbnail";
import { TutupBuku } from "./episodes/s4-ep05-tutup-buku/Video";
import { duration as s4Ep5Frames } from "./data/s4_ep5";
import { SatuKeluarga } from "./episodes/s4-ep04-satu-keluarga/Video";
import { duration as s4Ep4Frames, episode as s4Ep4 } from "./data/s4_ep4";
import { BukanKeponakanLagiThumbnail } from "./episodes/s4-ep03-bukan-keponakan-lagi/Thumbnail";
import { BukanKeponakanLagi } from "./episodes/s4-ep03-bukan-keponakan-lagi/Video";
import { episode as s4Ep3 } from "./data/s4_ep3";
import {Patungan,frames as patunganFrames} from "./episodes/dunia-ijal-patungan-beda-pesanan/Video";
import { MulaiDariNolRecut, recutFrames } from "./episodes/dunia-ijal-mulai-dari-nol-recut/Video";
import { MulaiDariNolFull, fullFrames } from "./episodes/dunia-ijal-mulai-dari-nol-full/Video";
import {JabatanApa,frames as jabatanFrames} from "./episodes/dunia-ijal-mulai-dari-nol-p2/Video";
import {KursiKetiga,PremiumQA,duration as kursiFrames} from "./episodes/dunia-ijal-mulai-dari-nol-p1/Video";
import React from "react";
import { episode as s4Ep1 } from "./data/s4_ep1";
import { CatatanTambahanThumbnail } from "./episodes/s4-ep02-catatan-tambahan/Thumbnail";
import { CatatanTambahan } from "./episodes/s4-ep02-catatan-tambahan/Video";
import { episode as s4Ep2 } from "./data/s4_ep2";
import { DelapanPagiThumbnail } from "./episodes/s4-ep01-delapan-pagi/Thumbnail";
import * as DelapanPagi from "./episodes/s4-ep01-delapan-pagi/Video";
import { Composition, Folder, Still } from "remotion";
import { Scene01Hook as Ep02Scene01 } from "./episodes/ep02-tidak-tidur-3-hari/scenes/Scene01Hook";
import { Scene02Day1 as Ep02Scene02 } from "./episodes/ep02-tidak-tidur-3-hari/scenes/Scene02Day1";
import { Scene03Day2 as Ep02Scene03 } from "./episodes/ep02-tidak-tidur-3-hari/scenes/Scene03Day2";
import { Scene04KokBisa as Ep02Scene04 } from "./episodes/ep02-tidak-tidur-3-hari/scenes/Scene04KokBisa";
import { Scene05Day3 as Ep02Scene05 } from "./episodes/ep02-tidak-tidur-3-hari/scenes/Scene05Day3";
import { Scene06Closing as Ep02Scene06 } from "./episodes/ep02-tidak-tidur-3-hari/scenes/Scene06Closing";
import { Ep02Thumbnail } from "./episodes/ep02-tidak-tidur-3-hari/Thumbnail";
import { Ep02Video } from "./episodes/ep02-tidak-tidur-3-hari/Video";
import {
  getKar01SceneTiming,
  KAR01_END_CARD_FRAMES,
  KAR01_TOTAL_FRAMES,
} from "./episodes/kar01-pujian-mahal/data";
import { EndCard as Kar01EndCard } from "./episodes/kar01-pujian-mahal/EndCard";
import { Scene01Hook as Kar01Scene01 } from "./episodes/kar01-pujian-mahal/scenes/Scene01Hook";
import { Scene02Pujian as Kar01Scene02 } from "./episodes/kar01-pujian-mahal/scenes/Scene02Pujian";
import { Scene03Janji as Kar01Scene03 } from "./episodes/kar01-pujian-mahal/scenes/Scene03Janji";
import { Scene04Meja as Kar01Scene04 } from "./episodes/kar01-pujian-mahal/scenes/Scene04Meja";
import { Scene05Lole as Kar01Scene05 } from "./episodes/kar01-pujian-mahal/scenes/Scene05Lole";
import { Scene06Cliffhanger as Kar01Scene06 } from "./episodes/kar01-pujian-mahal/scenes/Scene06Cliffhanger";
import { Kar01Thumbnail } from "./episodes/kar01-pujian-mahal/Thumbnail";
import { Kar01Video } from "./episodes/kar01-pujian-mahal/Video";
import {
  getKar02SceneTiming,
  KAR02_END_CARD_FRAMES,
  KAR02_TOTAL_FRAMES,
} from "./episodes/kar02-lembur-janji/data";
import { EndCardPart2 as Kar02EndCard } from "./episodes/kar02-lembur-janji/EndCard";
import { Scene01Rekap as Kar02Scene01 } from "./episodes/kar02-lembur-janji/scenes/Scene01Rekap";
import { Scene02Montase as Kar02Scene02 } from "./episodes/kar02-lembur-janji/scenes/Scene02Montase";
import { Scene03Hendra as Kar02Scene03 } from "./episodes/kar02-lembur-janji/scenes/Scene03Hendra";
import { Scene04Harapan as Kar02Scene04 } from "./episodes/kar02-lembur-janji/scenes/Scene04Harapan";
import { Scene05Raka as Kar02Scene05 } from "./episodes/kar02-lembur-janji/scenes/Scene05Raka";
import { Scene06ARakaLaptop as Kar02Scene06A } from "./episodes/kar02-lembur-janji/scenes/Scene06ARakaLaptop";
import { Scene06BShockCut as Kar02Scene06B } from "./episodes/kar02-lembur-janji/scenes/Scene06BShockCut";
import { Kar02Thumbnail } from "./episodes/kar02-lembur-janji/Thumbnail";
import { Kar02Video } from "./episodes/kar02-lembur-janji/Video";
import {
  getKar03SceneTiming,
  KAR03_END_CARD_FRAMES,
  KAR03_TOTAL_FRAMES,
} from "./episodes/kar03-berhenti-rajin/data";
import { EndCardPart3 as Kar03EndCard } from "./episodes/kar03-berhenti-rajin/EndCard";
import { Scene01Realization as Kar03Scene01 } from "./episodes/kar03-berhenti-rajin/scenes/Scene01Realization";
import { Scene02BatasJam as Kar03Scene02 } from "./episodes/kar03-berhenti-rajin/scenes/Scene02BatasJam";
import { Scene03Sindiran as Kar03Scene03 } from "./episodes/kar03-berhenti-rajin/scenes/Scene03Sindiran";
import { Scene04Bukti as Kar03Scene04 } from "./episodes/kar03-berhenti-rajin/scenes/Scene04Bukti";
import { Scene05Sistem as Kar03Scene05 } from "./episodes/kar03-berhenti-rajin/scenes/Scene05Sistem";
import { Scene06Ending as Kar03Scene06 } from "./episodes/kar03-berhenti-rajin/scenes/Scene06Ending";
import { Kar03Thumbnail } from "./episodes/kar03-berhenti-rajin/Thumbnail";
import { Kar03Video } from "./episodes/kar03-berhenti-rajin/Video";
import {
  getKar04SceneTiming,
  KAR04_END_CARD_FRAMES,
  KAR04_TOTAL_FRAMES,
} from "./episodes/kar04-bom-waktu/data";
import { EndCardPart4 as Kar04EndCard } from "./episodes/kar04-bom-waktu/EndCard";
import { Scene01Hook as Kar04Scene01 } from "./episodes/kar04-bom-waktu/scenes/Scene01Hook";
import { Scene02BomBerjalan as Kar04Scene02 } from "./episodes/kar04-bom-waktu/scenes/Scene02BomBerjalan";
import { Scene03ZoomMeledak as Kar04Scene03 } from "./episodes/kar04-bom-waktu/scenes/Scene03ZoomMeledak";
import { Scene04PanikLembur as Kar04Scene04 } from "./episodes/kar04-bom-waktu/scenes/Scene04PanikLembur";
import { Scene05JebakanMeeting as Kar04Scene05 } from "./episodes/kar04-bom-waktu/scenes/Scene05JebakanMeeting";
import { Kar04Thumbnail } from "./episodes/kar04-bom-waktu/Thumbnail";
import { Kar04Video } from "./episodes/kar04-bom-waktu/Video";
import { STORY_QNA_TIMING } from "./data/storyQna";
import { StoryIjalQna } from "./episodes/story-ijal-qna/StoryIjalQna";
import {
  S2_STORY_CURHAT_FPS,
  S2_STORY_CURHAT_TOTAL_FRAMES,
} from "./data/s2_story_curhat_weekend";
import { StoryCurhatWeekend } from "./episodes/s2-story-curhat-weekend/StoryCurhatWeekend";
import { PROMO_YT_DEFAULT_PROPS, PROMO_YT_TOTAL_FRAMES } from "./episodes/promo-yt-full-story/data";
import {
  calculatePromoYTFullMetadata,
  PromoYTFullStory,
} from "./episodes/promo-yt-full-story/PromoYTFullStory";
import {
  getKar05SceneTiming,
  KAR05_POST_CREDIT_FRAMES,
  KAR05_QUOTE_CARD_FRAMES,
  KAR05_TOTAL_FRAMES,
} from "./data/part5";
import { QuoteEndCard as Kar05QuoteCard } from "./episodes/kar05-ijal-bersuara/Part5Overlays";
import { Scene01IzinBicara as Kar05Scene01 } from "./episodes/kar05-ijal-bersuara/scenes/Scene01IzinBicara";
import { Scene02MembongkarSistem as Kar05Scene02 } from "./episodes/kar05-ijal-bersuara/scenes/Scene02MembongkarSistem";
import { Scene03CounterOffer as Kar05Scene03 } from "./episodes/kar05-ijal-bersuara/scenes/Scene03CounterOffer";
import { Scene04MicDropResign as Kar05Scene04 } from "./episodes/kar05-ijal-bersuara/scenes/Scene04MicDropResign";
import { Scene05MelangkahKeluar as Kar05Scene05 } from "./episodes/kar05-ijal-bersuara/scenes/Scene05MelangkahKeluar";
import { PostCreditExitScene as Kar05PostCredit } from "./episodes/kar05-ijal-bersuara/scenes/PostCreditExitScene";
import { Kar05Thumbnail } from "./episodes/kar05-ijal-bersuara/Thumbnail";
import { Kar05Video } from "./episodes/kar05-ijal-bersuara/Video";
import { REELS_QNA_TOTAL_FRAMES } from "./data/reelsQna";
import { ReelsQnaThumbnail } from "./episodes/reels-ijal-qna/Thumbnail";
import { ReelsIjalQnaVideo } from "./episodes/reels-ijal-qna/Video";
import { FullMovieThumbnail16x9 } from "./episodes/kar-full-movie/FullMovieThumbnail";
import {
  KAR_FULL_MOVIE_TOTAL_FRAMES,
  KarFullMovie16x9Video,
} from "./episodes/kar-full-movie/FullMovieVideo";
import {
  getS2Ep01SceneTiming,
  S2_EP01_TIMESKIP_FRAMES,
  S2_EP01_TOTAL_FRAMES,
} from "./data/s2_ep1";
import { S2Ep01Thumbnail } from "./episodes/s2-ep01-one-month-notice/Thumbnail";
import { S2Ep01Video } from "./episodes/s2-ep01-one-month-notice/Video";
import { Scene00ColdOpen as S2Ep01Scene00 } from "./episodes/s2-ep01-one-month-notice/scenes/Scene00ColdOpen";
import { Scene01KantorPagi as S2Ep01Scene01 } from "./episodes/s2-ep01-one-month-notice/scenes/Scene01KantorPagi";
import { Scene02RuangPakHendra as S2Ep01Scene02 } from "./episodes/s2-ep01-one-month-notice/scenes/Scene02RuangPakHendra";
import { Scene03KantorSiang as S2Ep01Scene03 } from "./episodes/s2-ep01-one-month-notice/scenes/Scene03KantorSiang";
import {
  getS2Ep02SceneTiming,
  S2_EP02_TIMESKIP_FRAMES,
  S2_EP02_TOTAL_FRAMES,
} from "./data/s2_ep2";
import { S2Ep02Thumbnail } from "./episodes/s2-ep02-cuti-rasa-kerja/Thumbnail";
import { S2Ep02Video } from "./episodes/s2-ep02-cuti-rasa-kerja/Video";
import { Scene01MejaKerjaVlookup as S2Ep02Scene01 } from "./episodes/s2-ep02-cuti-rasa-kerja/scenes/Scene01MejaKerjaVlookup";
import { Scene02MintaCuti as S2Ep02Scene02 } from "./episodes/s2-ep02-cuti-rasa-kerja/scenes/Scene02MintaCuti";
import { Scene03CutiKasur as S2Ep02Scene03 } from "./episodes/s2-ep02-cuti-rasa-kerja/scenes/Scene03CutiKasur";
import {
  getS2Ep03SceneTiming,
  S2_EP03_TIMESKIP_FRAMES,
  S2_EP03_TOTAL_FRAMES,
} from "./data/s2_ep3";
import { S2Ep03Thumbnail } from "./episodes/s2-ep03-seni-pulang-teng-go/Thumbnail";
import { S2Ep03Video } from "./episodes/s2-ep03-seni-pulang-teng-go/Video";
import { Scene00KlarifikasiSabotase as S2Ep03Scene00 } from "./episodes/s2-ep03-seni-pulang-teng-go/scenes/Scene00KlarifikasiSabotase";
import { Scene01PulangTengGo as S2Ep03Scene01 } from "./episodes/s2-ep03-seni-pulang-teng-go/scenes/Scene01PulangTengGo";
import { Scene02RuangPakHendra as S2Ep03Scene02 } from "./episodes/s2-ep03-seni-pulang-teng-go/scenes/Scene02RuangPakHendra";
import { Scene03ParkiranMotor as S2Ep03Scene03 } from "./episodes/s2-ep03-seni-pulang-teng-go/scenes/Scene03ParkiranMotor";
import {
  getS2Ep04SceneTiming,
  S2_EP04_TIMESKIP_FRAMES,
  S2_EP04_TOTAL_FRAMES,
} from "./data/s2_ep4";
import { S2Ep04Thumbnail } from "./episodes/s2-ep04-drama-paklaring/Thumbnail";
import { S2Ep04Video } from "./episodes/s2-ep04-drama-paklaring/Video";
import { Scene01RuangHRD as S2Ep04Scene01 } from "./episodes/s2-ep04-drama-paklaring/scenes/Scene01RuangHRD";
import { Scene02KoridorKantor as S2Ep04Scene02 } from "./episodes/s2-ep04-drama-paklaring/scenes/Scene02KoridorKantor";
import { Scene03HMin1 as S2Ep04Scene03 } from "./episodes/s2-ep04-drama-paklaring/scenes/Scene03HMin1";
import {
  getS2Ep05SceneTiming,
  S2_EP05_TIMESKIP_FRAMES,
  S2_EP05_TOTAL_FRAMES,
} from "./data/s2_ep5";
import { S2Ep05Thumbnail } from "./episodes/s2-ep05-hari-terakhir/Thumbnail";
import { S2Ep05Video } from "./episodes/s2-ep05-hari-terakhir/Video";
import { Scene01MomenRaka as S2Ep05Scene01 } from "./episodes/s2-ep05-hari-terakhir/scenes/Scene01MomenRaka";
import { Scene02PamitLole as S2Ep05Scene02 } from "./episodes/s2-ep05-hari-terakhir/scenes/Scene02PamitLole";
import { Scene03KeluarKantor as S2Ep05Scene03 } from "./episodes/s2-ep05-hari-terakhir/scenes/Scene03KeluarKantor";
import { Scene05PostCredit as S2Ep05Scene05 } from "./episodes/s2-ep05-hari-terakhir/scenes/Scene05PostCredit";
import { S2_BLOOPER_TOTAL_FRAMES } from "./data/s2_blooper_parkiran";
import { S2BlooperTim39ParkiranVideo } from "./episodes/s2-blooper-tim39-parkiran/Video";
import {
  getS2WeekendEp01SceneTiming,
  S2_WEEKEND_EP01_TIMESKIP_FRAMES,
  S2_WEEKEND_EP01_TOTAL_FRAMES,
} from "./data/s2_weekend_ep1";
import { S2WeekendEp01Thumbnail } from "./episodes/s2-weekend-ep01-rotasi-it/Thumbnail";
import { S2WeekendEp01Video } from "./episodes/s2-weekend-ep01-rotasi-it/Video";
import { HARI_IBU_FPS, HARI_IBU_TOTAL_FRAMES } from "./episodes/igstory-hari-ibu-ijal/data";
import { IGStoryHariIbuIjalThumbnail } from "./episodes/igstory-hari-ibu-ijal/Thumbnail";
import { IGStoryHariIbuIjal } from "./episodes/igstory-hari-ibu-ijal/Video";
import {
  StoryLiburKopiBox,
  StoryLiburKopiClean,
} from "./episodes/story-libur-kopi/StoryLiburKopi";
import { Scene01HookKondisiAwal as S2WkEp01Scene01 } from "./episodes/s2-weekend-ep01-rotasi-it/scenes/Scene01HookKondisiAwal";
import { Scene02UsulRotasi as S2WkEp01Scene02 } from "./episodes/s2-weekend-ep01-rotasi-it/scenes/Scene02UsulRotasi";
import { Scene03EfekDomino as S2WkEp01Scene03 } from "./episodes/s2-weekend-ep01-rotasi-it/scenes/Scene03EfekDomino";
import { Scene04BalikDanPunchline as S2WkEp01Scene04 } from "./episodes/s2-weekend-ep01-rotasi-it/scenes/Scene04BalikDanPunchline";
import { Scene05ClosingCta as S2WkEp01Scene05 } from "./episodes/s2-weekend-ep01-rotasi-it/scenes/Scene05ClosingCta";
import { getSw02SceneTiming, SW02_TOTAL_FRAMES } from "./episodes/sw02-jebakan-odp-150jt/data";
import { Sw02Thumbnail } from "./episodes/sw02-jebakan-odp-150jt/Thumbnail";
import { Sw02JebakanOdpVideo } from "./episodes/sw02-jebakan-odp-150jt/Video";
import { Scene01HookIntro as Sw02Scene01 } from "./episodes/sw02-jebakan-odp-150jt/scenes/Scene01HookIntro";
import { Scene02OdpProbation as Sw02Scene02 } from "./episodes/sw02-jebakan-odp-150jt/scenes/Scene02OdpProbation";
import { Scene03LemburIjazah as Sw02Scene03 } from "./episodes/sw02-jebakan-odp-150jt/scenes/Scene03LemburIjazah";
import { Scene04ResignPulang as Sw02Scene04 } from "./episodes/sw02-jebakan-odp-150jt/scenes/Scene04ResignPulang";
import { Scene05PlotTwistHrd as Sw02Scene05 } from "./episodes/sw02-jebakan-odp-150jt/scenes/Scene05PlotTwistHrd";
import { Scene06DeadpanStreisand as Sw02Scene06 } from "./episodes/sw02-jebakan-odp-150jt/scenes/Scene06DeadpanStreisand";
import { Scene07EndingCta as Sw02Scene07 } from "./episodes/sw02-jebakan-odp-150jt/scenes/Scene07EndingCta";
import { getSw03SceneTiming, SW03_TOTAL_FRAMES } from "./episodes/sw03-admin-gudang/data";
import { Sw03Thumbnail } from "./episodes/sw03-admin-gudang/Thumbnail";
import { Sw03AdminGudangVideo } from "./episodes/sw03-admin-gudang/Video";
import { Scene01Hook as Sw03Scene01 } from "./episodes/sw03-admin-gudang/scenes/Scene01Hook";
import {
  HostPreview as Sw03HostPreview,
  SW03_HOST_PREVIEW_FRAMES,
} from "./episodes/sw03-admin-gudang/scenes/HostPreview";
import { Scene02HariAwal as Sw03Scene02 } from "./episodes/sw03-admin-gudang/scenes/Scene02HariAwal";
import { Scene03PelanRapi as Sw03Scene03 } from "./episodes/sw03-admin-gudang/scenes/Scene03PelanRapi";
import { Scene04BebanBertambah as Sw03Scene04 } from "./episodes/sw03-admin-gudang/scenes/Scene04BebanBertambah";
import { Scene05PulangMalam as Sw03Scene05 } from "./episodes/sw03-admin-gudang/scenes/Scene05PulangMalam";
import { Scene06PintuBaru as Sw03Scene06 } from "./episodes/sw03-admin-gudang/scenes/Scene06PintuBaru";
import { Scene07TwistDuaOrang as Sw03Scene07 } from "./episodes/sw03-admin-gudang/scenes/Scene07TwistDuaOrang";
import { Scene08PayoffClosing as Sw03Scene08 } from "./episodes/sw03-admin-gudang/scenes/Scene08PayoffClosing";
import {
  getS3Ep01SceneTiming,
  S3_EP01_TIMESKIP_FRAMES,
  S3_EP01_TOTAL_FRAMES,
} from "./episodes/s3-ep01-salah-meja-pak/data";
import { S3Ep01Thumbnail } from "./episodes/s3-ep01-salah-meja-pak/Thumbnail";
import { S3Ep01Video } from "./episodes/s3-ep01-salah-meja-pak/Video";
import { Scene01KetemuMantanBos as S3Ep01Scene01 } from "./episodes/s3-ep01-salah-meja-pak/scenes/Scene01KetemuMantanBos";
import { Scene02LaporCoi as S3Ep01Scene02 } from "./episodes/s3-ep01-salah-meja-pak/scenes/Scene02LaporCoi";
import { Scene03SlideCliffhanger as S3Ep01Scene03 } from "./episodes/s3-ep01-salah-meja-pak/scenes/Scene03SlideCliffhanger";
import {
  getS3Ep02SceneTiming,
  S3_EP02_TIMESKIP1_FRAMES,
  S3_EP02_TIMESKIP2_FRAMES,
  S3_EP02_TOTAL_FRAMES,
} from "./episodes/s3-ep02-culture-shock-wa-malam/data";
import { S3Ep02Thumbnail } from "./episodes/s3-ep02-culture-shock-wa-malam/Thumbnail";
import { S3Ep02Video } from "./episodes/s3-ep02-culture-shock-wa-malam/Video";
import { Scene00NgelesHendra as S3Ep02Scene00 } from "./episodes/s3-ep02-culture-shock-wa-malam/scenes/Scene00NgelesHendra";
import { Scene01KantorSehat as S3Ep02Scene01 } from "./episodes/s3-ep02-culture-shock-wa-malam/scenes/Scene01KantorSehat";
import { Scene02HendraMalam as S3Ep02Scene02 } from "./episodes/s3-ep02-culture-shock-wa-malam/scenes/Scene02HendraMalam";
import { Scene03WaMalamCliffhanger as S3Ep02Scene03 } from "./episodes/s3-ep02-culture-shock-wa-malam/scenes/Scene03WaMalamCliffhanger";
import {
  getS3Ep03SceneTiming,
  S3_EP03_TIMESKIP_FRAMES,
  S3_EP03_TOTAL_FRAMES,
} from "./episodes/s3-ep03-giliran-lole-pengakuan-raka/data";
import { S3Ep03Thumbnail } from "./episodes/s3-ep03-giliran-lole-pengakuan-raka/Thumbnail";
import { S3Ep03Video } from "./episodes/s3-ep03-giliran-lole-pengakuan-raka/Video";
import { Scene01LemburKantorLama as S3Ep03Scene01 } from "./episodes/s3-ep03-giliran-lole-pengakuan-raka/scenes/Scene01LemburKantorLama";
import { Scene02LoleCurhatIjal as S3Ep03Scene02 } from "./episodes/s3-ep03-giliran-lole-pengakuan-raka/scenes/Scene02LoleCurhatIjal";
import { Scene03ChatRakaCliffhanger as S3Ep03Scene03 } from "./episodes/s3-ep03-giliran-lole-pengakuan-raka/scenes/Scene03ChatRakaCliffhanger";
import {
  getS3Ep04SceneTiming,
  S3_EP04_TOTAL_FRAMES,
} from "./episodes/s3-ep04-hari-penentuan-tender/data";
import { S3Ep04Thumbnail } from "./episodes/s3-ep04-hari-penentuan-tender/Thumbnail";
import { S3Ep04Video } from "./episodes/s3-ep04-hari-penentuan-tender/Video";
import { Scene01PembukaanFinal as S3Ep04Scene01 } from "./episodes/s3-ep04-hari-penentuan-tender/scenes/Scene01PembukaanFinal";
import { Scene02TigaPertanyaan as S3Ep04Scene02 } from "./episodes/s3-ep04-hari-penentuan-tender/scenes/Scene02TigaPertanyaan";
import { Scene03RakaMeledakCliffhanger as S3Ep04Scene03 } from "./episodes/s3-ep04-hari-penentuan-tender/scenes/Scene03RakaMeledakCliffhanger";
import {
  getS3Ep05SceneTiming,
  S3_EP05_TOTAL_FRAMES,
} from "./episodes/s3-ep05-posisi-berbalik/data";
import { S3Ep05Thumbnail } from "./episodes/s3-ep05-posisi-berbalik/Thumbnail";
import { S3Ep05Video } from "./episodes/s3-ep05-posisi-berbalik/Video";
import { Scene01KeputusanObjektif as S3Ep05Scene01 } from "./episodes/s3-ep05-posisi-berbalik/scenes/Scene01KeputusanObjektif";
import { Scene02NusantaraPagi as S3Ep05Scene02 } from "./episodes/s3-ep05-posisi-berbalik/scenes/Scene02NusantaraPagi";
import { Scene03SoreBersamaLole as S3Ep05Scene03 } from "./episodes/s3-ep05-posisi-berbalik/scenes/Scene03SoreBersamaLole";
import { Scene05PostCredit as S3Ep05Scene05 } from "./episodes/s3-ep05-posisi-berbalik/scenes/Scene05PostCredit";
import { TimeSkipCard as S2TimeSkipCard } from "./shared/components/Season2Overlays";
import { CastReview } from "./shared/three/CastReview";
import { SariReview } from "./shared/three/SariReview";
import { CommonsPreview } from "./shared/three/universe/CommonsPreview";
import { LivingKampung, livingFrames } from "./shared/three/universe/LivingKampung";
import { FoleyStudy } from "./shared/audio/FoleyStudy";
import { passFrames } from "./shared/audio/foleyCuts";
import { Interiors } from "./shared/three/universe/Interiors";
import { PopulationPreview, populationSchema } from "./shared/three/universe/PopulationPreview";
import { frames as interiorFrames } from "./shared/three/sets/interiors/blocking";
import { MotionPreview } from "./shared/three/MotionPreview";
import { GaitPreview } from "./shared/three/GaitPreview";
import { gaitFrames, motionFrames } from "./shared/three/motionStudy";
import { worldFrames } from "./shared/three/sets/lane/commonsMap";
import { castFrames } from "./shared/three/castBlocking";
import { DimasPreview, dimasFrames } from "./shared/three/DimasPreview";
import { RakaPreview, LoleLock, rakaFrames } from "./shared/three/RakaPreview";
import { LolePreview, loleFrames, LoleFringePreview, fringeFrames } from "./shared/three/LolePreview";
import { IjalTwoBlockPreview, twoBlockFrames } from "./shared/three/IjalTwoBlockPreview";
import { IjalHeadPreview, headFrames } from "./shared/three/IjalHeadPreview";
import { IjalPolishPreview, polishFrames } from "./shared/three/IjalPolishPreview";
import { IjalOrganicPreview, organicPreviewFrames } from "./shared/three/IjalOrganicPreview";
import { IjalPolishCompare } from "./shared/three/IjalPolishCompare";
import { AllCastPolishPreview } from "./shared/three/AllCastPolishPreview";
import { BrandCastCardS3, BrandCastLineupS3 } from "./shared/three/BrandCastSheetS3";
import { WeekendHighlightBanner } from "./shared/three/WeekendHighlightBanner";
import { MeetingPreview } from "./shared/three/universe/MeetingPreview";
import { StreetPreview } from "./shared/three/universe/StreetPreview";
import { StreetPilot } from "./shared/three/universe/StreetPilot";
import { draftFrames as parcelDraftFrames } from "./standalone/paket-salah-alamat/staging";
import { Episode as PaketSalahAlamat, Cover as PaketCover } from "./standalone/paket-salah-alamat/Episode";
import { ParcelDraft, ParcelPayoff } from "./standalone/paket-salah-alamat/Preview";
import { VisualPolish, visualSchema, visualDuration } from "./shared/three/universe/VisualPolish";
import { MobilityPreview, mobilitySchema } from "./shared/three/universe/MobilityPreview";
import { WarungPreview } from "./shared/three/universe/WarungPreview";
import { LifePreview } from "./shared/three/universe/LifePreview";
import { LanePreview } from "./shared/three/universe/LanePreview";
import { ActingPreview } from "./shared/three/universe/ActingPreview";
import { LocationPilot } from "./shared/three/universe/LocationPilot";
import { LocationPreview } from "./shared/three/universe/LocationPreview";
import {
  OfficeDeskTensePreview,
  OfficeMeetingBasePreview,
} from "./shared/three/OfficeBasePreview";

const KAR_S1 = getKar01SceneTiming("s1_hook");
const KAR_S2 = getKar01SceneTiming("s2_pujian");
const KAR_S3 = getKar01SceneTiming("s3_janji");
const KAR_S4 = getKar01SceneTiming("s4_meja");
const KAR_S5 = getKar01SceneTiming("s5_lole");
const KAR_S6 = getKar01SceneTiming("s6_cliffhanger");

const KAR2_S1 = getKar02SceneTiming("s1_rekap");
const KAR2_S2 = getKar02SceneTiming("s2_montase");
const KAR2_S3 = getKar02SceneTiming("s3_hendra");
const KAR2_S4 = getKar02SceneTiming("s4_harapan");
const KAR2_S5 = getKar02SceneTiming("s5_raka");
const KAR2_S6A = getKar02SceneTiming("s6a_raka_laptop");
const KAR2_S6B = getKar02SceneTiming("s6b_shock_cut");

const KAR3_S1 = getKar03SceneTiming("s1_realization");
const KAR3_S2 = getKar03SceneTiming("s2_batas_jam");
const KAR3_S3 = getKar03SceneTiming("s3_sindiran");
const KAR3_S4 = getKar03SceneTiming("s4_bukti");
const KAR3_S5 = getKar03SceneTiming("s5_sistem");
const KAR3_S6 = getKar03SceneTiming("s6_ending");

const KAR4_S1 = getKar04SceneTiming("s1_hook");
const KAR4_S2 = getKar04SceneTiming("s2_bom_berjalan");
const KAR4_S3 = getKar04SceneTiming("s3_zoom_meledak");
const KAR4_S4 = getKar04SceneTiming("s4_panik_lembur");
const KAR4_S5 = getKar04SceneTiming("s5_jebakan_meeting");

const KAR5_S1 = getKar05SceneTiming("s1_izin_bicara");
const KAR5_S2 = getKar05SceneTiming("s2_membongkar_sistem");
const KAR5_S3 = getKar05SceneTiming("s3_counter_offer");
const KAR5_S4 = getKar05SceneTiming("s4_mic_drop_resign");
const KAR5_S5 = getKar05SceneTiming("s5_melangkah_keluar");

const S2E1_S0 = getS2Ep01SceneTiming("s0_cold_open");
const S2E1_S1 = getS2Ep01SceneTiming("s1_kantor_pagi");
const S2E1_S2 = getS2Ep01SceneTiming("s2_ruang_hendra");
const S2E1_S3 = getS2Ep01SceneTiming("s3_kantor_siang");

const S2E2_S1 = getS2Ep02SceneTiming("s1_meja_kerja_vlookup");
const S2E2_S2 = getS2Ep02SceneTiming("s2_minta_cuti");
const S2E2_S3 = getS2Ep02SceneTiming("s3_cuti_kasur");

const S2E3_S0 = getS2Ep03SceneTiming("s0_klarifikasi_sabotase");
const S2E3_S1 = getS2Ep03SceneTiming("s1_pulang_teng_go");
const S2E3_S2 = getS2Ep03SceneTiming("s2_ruang_hendra");
const S2E3_S3 = getS2Ep03SceneTiming("s3_parkiran_motor");

const S2E4_S1 = getS2Ep04SceneTiming("s1_ruang_hrd");
const S2E4_S2 = getS2Ep04SceneTiming("s2_koridor_kantor");
const S2E4_S3 = getS2Ep04SceneTiming("s3_h_min_1");

const S2E5_S1 = getS2Ep05SceneTiming("s1_momen_jujur_raka");
const S2E5_S2 = getS2Ep05SceneTiming("s2_pamit_lole");
const S2E5_S3 = getS2Ep05SceneTiming("s3_keluar_kantor");
const S2E5_S5 = getS2Ep05SceneTiming("s5_post_credit");

const S2WK1_S1 = getS2WeekendEp01SceneTiming("s1_hook_kondisi_awal");
const SW02_S1 = getSw02SceneTiming("s1_hook_intro");
const SW02_S2 = getSw02SceneTiming("s2_odp_probation");
const SW02_S3 = getSw02SceneTiming("s3_lembur_ijazah");
const SW02_S4 = getSw02SceneTiming("s4_resign_pulang");
const SW02_S5 = getSw02SceneTiming("s5_plot_twist_hrd");
const SW02_S6 = getSw02SceneTiming("s6_deadpan_streisand");
const SW02_S7 = getSw02SceneTiming("s7_ending_cta");
const SW03_S1 = getSw03SceneTiming("s1_hook");
const SW03_S2 = getSw03SceneTiming("s2_hari_awal");
const SW03_S3 = getSw03SceneTiming("s3_pelan_rapi");
const SW03_S4 = getSw03SceneTiming("s4_beban_bertambah");
const SW03_S5 = getSw03SceneTiming("s5_pulang_malam");
const SW03_S6 = getSw03SceneTiming("s6_pintu_baru");
const SW03_S7 = getSw03SceneTiming("s7_twist_dua_orang");
const SW03_S8 = getSw03SceneTiming("s8_payoff_closing");
const S2WK1_S2 = getS2WeekendEp01SceneTiming("s2_usul_rotasi");
const S2WK1_S3 = getS2WeekendEp01SceneTiming("s3_efek_domino");
const S2WK1_S4 = getS2WeekendEp01SceneTiming("s4_ditarik_balik_dan_punchline");
const S2WK1_S5 = getS2WeekendEp01SceneTiming("s5_closing_cta");

const S3E1_S1 = getS3Ep01SceneTiming("s1_ketemu_mantan_bos");
const S3E1_S2 = getS3Ep01SceneTiming("s2_lapor_coi");
const S3E1_S3 = getS3Ep01SceneTiming("s3_slide_cliffhanger");

const S3E2_S0 = getS3Ep02SceneTiming("s0_ngeles_pak_hendra");
const S3E2_S1 = getS3Ep02SceneTiming("s1_kantor_sehat_jam_5");
const S3E2_S2 = getS3Ep02SceneTiming("s2_hendra_malam");
const S3E2_S3 = getS3Ep02SceneTiming("s3_wa_malam_cliffhanger");

const S3E3_S1 = getS3Ep03SceneTiming("s1_lembur_kantor_lama");
const S3E3_S2 = getS3Ep03SceneTiming("s2_lole_curhat_ijal");
const S3E3_S3 = getS3Ep03SceneTiming("s3_chat_raka_cliffhanger");
const S3E4_S1 = getS3Ep04SceneTiming("s1_pembukaan_final");
const S3E4_S2 = getS3Ep04SceneTiming("s2_tiga_pertanyaan");
const S3E4_S3 = getS3Ep04SceneTiming("s3_raka_meledak_cliffhanger");
const S3E5_S1 = getS3Ep05SceneTiming("s1_keputusan_objektif");
const S3E5_S2 = getS3Ep05SceneTiming("s2_nusantara_pagi");
const S3E5_S3 = getS3Ep05SceneTiming("s3_sore_bersama_lole");
const S3E5_S5 = getS3Ep05SceneTiming("s5_post_credit");

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Standalone">
        <Composition id="DuniaIjal-Patungan-BedaPesanan" component={Patungan} width={1080} height={1920} fps={30} durationInFrames={patunganFrames} />
        <Composition id="DuniaIjal-MulaiDariNol-Full" component={MulaiDariNolFull} width={1080} height={1920} fps={30} durationInFrames={fullFrames} />
        <Composition id="DuniaIjal-MulaiDariNol-Recut" component={MulaiDariNolRecut} width={1080} height={1920} fps={30} durationInFrames={recutFrames} />
        <Composition id="DuniaIjal-MulaiDariNol-P2" component={JabatanApa} width={1080} height={1920} fps={30} durationInFrames={jabatanFrames} />
        <Composition id="DuniaIjal-MulaiDariNol-P1" component={KursiKetiga} width={1080} height={1920} fps={30} durationInFrames={kursiFrames} />
        <Composition id="DuniaIjal-MulaiDariNol-P1-Premium-QA" component={PremiumQA} width={1080} height={1920} fps={30} durationInFrames={kursiFrames} />
        <Composition id="Paket-Salah-Alamat" component={PaketSalahAlamat} width={1080} height={1920} fps={30} durationInFrames={1020} />
        <Still id="Paket-Salah-Alamat-Cover" component={PaketCover} width={1080} height={1920} />
        <Composition
          id="Paket-Salah-Alamat-Draft"
          component={ParcelDraft}
          width={1080}
          height={1920}
          fps={30}
          durationInFrames={parcelDraftFrames}
        />
        <Still id="Paket-Salah-Alamat-Payoff" component={ParcelPayoff} width={1080} height={1920} />
      </Folder>
      <Folder name="Shared">
        <Composition
          id="Universe-Visual-Polish-V22"
          component={VisualPolish}
          schema={visualSchema}
          durationInFrames={visualDuration}
          width={1080}
          height={1920}
          fps={30}
          defaultProps={{ view: "banding", light: "otomatis", labels: true, lens: true, profile: "cinematic" }}
        />
        <Composition
          id="Universe-Neighborhood-Life-C"
          component={MobilityPreview}
          schema={mobilitySchema}
          durationInFrames={320}
          width={1080}
          height={1920}
          fps={30}
          defaultProps={{ density: "ramai" }}
        />
        <Composition
          id="Universe-Neighborhood-Life-B"
          component={WarungPreview}
          durationInFrames={360}
          width={1080}
          height={1920}
          fps={30}
          defaultProps={{ openShop: true, activity: true }}
        />
        <Composition
          id="Universe-Neighborhood-Life-A"
          component={LifePreview}
          durationInFrames={426}
          width={1080}
          height={1920}
          fps={30}
          defaultProps={{ expanded: true, residents: true }}
        />
        <Composition
          id="Universe-Connected-Neighborhood"
          component={LanePreview}
          durationInFrames={261}
          width={1080}
          height={1920}
          fps={30}
          defaultProps={{ view: "walk" }}
        />
        <Composition
          id="Universe-Acting-Pilot"
          component={ActingPreview}
          durationInFrames={210}
          width={1080}
          height={1920}
          fps={30}
          defaultProps={{ outfit: "work", solo: false }}
        />
        <Composition
          id="Universe-Acting-Reaction"
          component={ActingPreview}
          durationInFrames={120}
          width={1080}
          height={1920}
          fps={30}
          defaultProps={{ outfit: "casual", solo: true }}
        />
        <Composition
          id="Universe-Location-Review"
          component={LocationPreview}
          durationInFrames={270}
          width={1080}
          height={1920}
          fps={30}
          defaultProps={{ showName: true }}
        />
        <Composition
          id="Universe-Location-Pilot"
          component={LocationPilot}
          durationInFrames={210}
          width={1080}
          height={1920}
          fps={30}
          defaultProps={{ preset: "halte-pagi" }}
        />
        <Composition
          id="Universe-Street-Pilot"
          component={StreetPilot}
          durationInFrames={210}
          width={1080}
          height={1920}
          fps={30}
          defaultProps={{ preset: "halte-pagi" }}
        />
        <Composition
          id="Universe-Street-Preview"
          component={StreetPreview}
          durationInFrames={120}
          width={1080}
          height={1920}
          fps={30}
          defaultProps={{ preset: "shopfront", lighting: "morning_bright", seed: 17 }}
        />
        <Composition
          id="Universe-Meeting-Preview"
          component={MeetingPreview}
          durationInFrames={210}
          width={1080}
          height={1920}
          fps={30}
        />
        <Composition
          id="Shared-Cast-V25F"
          component={CastReview}
          width={1080}
          height={1920}
          fps={30}
          durationInFrames={castFrames}
          defaultProps={{ view: "premium" }}
        />
        <Composition
          id="Shared-Dimas-Premium-V25E"
          component={DimasPreview}
          width={1600}
          height={900}
          fps={30}
          durationInFrames={dimasFrames}
          defaultProps={{ view: "both" }}
        />
        <Composition id="Shared-Sari-V26A" component={SariReview} width={1920} height={1080} fps={30} durationInFrames={475} />
        <Composition id="Universe-Kampung-V26B" component={CommonsPreview} width={1080} height={1920} fps={30} durationInFrames={worldFrames} />
        <Composition id="Universe-Living-Kampung-V29A" component={LivingKampung} width={1920} height={1080} fps={30} durationInFrames={livingFrames} />
        <Composition id="Universe-Foley-V210A" component={FoleyStudy} width={1920} height={1080} fps={30} durationInFrames={passFrames * 2} />
        <Composition id="Universe-Interiors-V29B" component={Interiors} width={1920} height={1080} fps={30} durationInFrames={interiorFrames} />
        <Composition id="Universe-Population-V29C" component={PopulationPreview} schema={populationSchema} defaultProps={{density: "ramai" as const}} width={1920} height={1080} fps={30} durationInFrames={590} />
        <Composition id="Universe-Motion-V26C" component={MotionPreview} width={1920} height={1080} fps={30} durationInFrames={motionFrames} />
        <Composition id="Universe-Gait-V26C" component={GaitPreview} width={1920} height={1080} fps={30} durationInFrames={gaitFrames} />
        <Still id="Shared-Lole-Canon-V25D" component={LoleLock} width={1600} height={900} />
        <Composition
          id="Shared-Raka-Premium-V25D"
          component={RakaPreview}
          width={1600}
          height={900}
          fps={30}
          durationInFrames={rakaFrames}
          defaultProps={{ view: "both" }}
        />
        <Composition
          id="Shared-Lole-Fringe-V25C2"
          component={LoleFringePreview}
          width={1600}
          height={900}
          fps={30}
          durationInFrames={fringeFrames}
        />
        <Composition
          id="Shared-Lole-Premium-V25C1"
          component={LolePreview}
          width={1600}
          height={900}
          fps={30}
          durationInFrames={loleFrames}
          defaultProps={{ view: "both" }}
        />
        <Composition
          id="Shared-Ijal-TwoBlock-V25B2"
          component={IjalTwoBlockPreview}
          width={1600}
          height={900}
          fps={30}
          durationInFrames={twoBlockFrames}
        />
        <Composition
          id="Shared-Ijal-Face-V25B1"
          component={IjalHeadPreview}
          width={1600}
          height={1440}
          fps={30}
          durationInFrames={headFrames}
        />
        <Composition
          id="Shared-Ijal-Polish-V25B"
          component={IjalPolishPreview}
          width={1600}
          height={1080}
          fps={30}
          durationInFrames={polishFrames}
          defaultProps={{ view: "both", benchmark: false }}
        />
        <Composition
          id="Shared-Ijal-Organic-V25A"
          component={IjalOrganicPreview}
          width={1600}
          height={1080}
          fps={30}
          durationInFrames={organicPreviewFrames}
          defaultProps={{ view: "both" }}
        />
        <Still
          id="Shared-Ijal-Polish-Compare"
          component={IjalPolishCompare}
          width={760}
          height={900}
          defaultProps={{ angle: "side90", version: "after" }}
        />
        <Still
          id="Shared-Cast-Polish-Preview"
          component={AllCastPolishPreview}
          width={1440}
          height={760}
          defaultProps={{ character: "lineup", angle: "front34", version: "after" }}
        />
        <Still
          id="Brand-S3-Cast-Lineup"
          component={BrandCastLineupS3}
          width={1920}
          height={1080}
        />
        <Still
          id="Brand-S3-Cast-Card"
          component={BrandCastCardS3}
          width={1080}
          height={1080}
          defaultProps={{ member: "ijal" }}
        />
        <Still
          id="Brand-Weekend-Highlight-Banner"
          component={WeekendHighlightBanner}
          width={1080}
          height={1920}
        />
        <Still
          id="Shared-Office-Meeting-Preview"
          component={OfficeMeetingBasePreview}
          width={1080}
          height={1920}
        />
        <Still
          id="Shared-Office-Desk-Tense-Preview"
          component={OfficeDeskTensePreview}
          width={1080}
          height={1920}
        />
      </Folder>
    <Folder name="Ep02-TidakTidur3Hari">
      <Composition
        id="Ep02-TidakTidur3Hari"
        component={Ep02Video}
        durationInFrames={2281}
        fps={30}
        width={1080}
        height={1920}
      />
      <Still
        id="Ep02-Thumbnail"
        component={Ep02Thumbnail}
        width={1080}
        height={1920}
      />
      <Folder name="Scenes">
        <Composition
          id="Ep02-Scene01-Hook"
          component={Ep02Scene01}
          durationInFrames={428}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Ep02-Scene02-24Jam"
          component={Ep02Scene02}
          durationInFrames={344}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Ep02-Scene03-48Jam"
          component={Ep02Scene03}
          durationInFrames={347}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Ep02-Scene04-KokBisa"
          component={Ep02Scene04}
          durationInFrames={354}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Ep02-Scene05-72Jam"
          component={Ep02Scene05}
          durationInFrames={420}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Ep02-Scene06-Closing"
          component={Ep02Scene06}
          durationInFrames={448}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>
    </Folder>
    <Folder name="S1-KutukanAnakRajin">
      <Folder name="KAR01-KutukanAnakRajin-Part1">
        <Composition
          id="KAR01-PujianMahal"
          component={Kar01Video}
          durationInFrames={KAR01_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Still
          id="KAR01-Thumbnail"
          component={Kar01Thumbnail}
          width={1080}
          height={1920}
        />
        <Folder name="Scenes">
          <Composition
            id="KAR01-Scene01-Hook"
            component={Kar01Scene01}
            durationInFrames={KAR_S1.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="KAR01-Scene02-Pujian"
            component={Kar01Scene02}
            durationInFrames={KAR_S2.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="KAR01-Scene03-Janji"
            component={Kar01Scene03}
            durationInFrames={KAR_S3.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="KAR01-Scene04-Meja"
            component={Kar01Scene04}
            durationInFrames={KAR_S4.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="KAR01-Scene05-Lole"
            component={Kar01Scene05}
            durationInFrames={KAR_S5.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="KAR01-Scene06-Cliffhanger"
            component={Kar01Scene06}
            durationInFrames={KAR_S6.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="KAR01-EndCard"
            component={Kar01EndCard}
            durationInFrames={KAR01_END_CARD_FRAMES}
            fps={30}
            width={1080}
            height={1920}
          />
        </Folder>
      </Folder>
      <Folder name="KAR02-KutukanAnakRajin-Part2">
        <Composition
          id="KAR02-LemburJanji"
          component={Kar02Video}
          durationInFrames={KAR02_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Still
          id="KAR02-Thumbnail"
          component={Kar02Thumbnail}
          width={1080}
          height={1920}
        />
        <Folder name="Scenes">
          <Composition
            id="KAR02-Scene01-Rekap"
            component={Kar02Scene01}
            durationInFrames={KAR2_S1.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="KAR02-Scene02-Montase"
            component={Kar02Scene02}
            durationInFrames={KAR2_S2.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="KAR02-Scene03-Hendra"
            component={Kar02Scene03}
            durationInFrames={KAR2_S3.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="KAR02-Scene04-Harapan"
            component={Kar02Scene04}
            durationInFrames={KAR2_S4.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="KAR02-Scene05-Raka"
            component={Kar02Scene05}
            durationInFrames={KAR2_S5.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="KAR02-Scene06A-RakaLaptop"
            component={Kar02Scene06A}
            durationInFrames={KAR2_S6A.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="KAR02-Scene06B-ShockCut"
            component={Kar02Scene06B}
            durationInFrames={KAR2_S6B.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="KAR02-EndCard"
            component={Kar02EndCard}
            durationInFrames={KAR02_END_CARD_FRAMES}
            fps={30}
            width={1080}
            height={1920}
          />
        </Folder>
      </Folder>
      <Folder name="KAR03-KutukanAnakRajin-Part3">
        <Composition
          id="KAR03-BerhentiRajin"
          component={Kar03Video}
          durationInFrames={KAR03_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Still
          id="KAR03-Thumbnail"
          component={Kar03Thumbnail}
          width={1080}
          height={1920}
        />
        <Folder name="Scenes">
          <Composition
            id="KAR03-Scene01-Realization"
            component={Kar03Scene01}
            durationInFrames={KAR3_S1.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="KAR03-Scene02-BatasJam"
            component={Kar03Scene02}
            durationInFrames={KAR3_S2.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="KAR03-Scene03-Sindiran"
            component={Kar03Scene03}
            durationInFrames={KAR3_S3.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="KAR03-Scene04-Bukti"
            component={Kar03Scene04}
            durationInFrames={KAR3_S4.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="KAR03-Scene05-Sistem"
            component={Kar03Scene05}
            durationInFrames={KAR3_S5.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="KAR03-Scene06-Ending"
            component={Kar03Scene06}
            durationInFrames={KAR3_S6.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="KAR03-EndCard"
            component={Kar03EndCard}
            durationInFrames={KAR03_END_CARD_FRAMES}
            fps={30}
            width={1080}
            height={1920}
          />
        </Folder>
      </Folder>
      <Folder name="KAR04-KutukanAnakRajin-Part4">
        <Composition
          id="KAR04-BomWaktu"
          component={Kar04Video}
          durationInFrames={KAR04_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Still
          id="KAR04-Thumbnail"
          component={Kar04Thumbnail}
          width={1080}
          height={1920}
        />
        <Folder name="Scenes">
          <Composition
            id="KAR04-Scene01-Hook"
            component={Kar04Scene01}
            durationInFrames={KAR4_S1.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="KAR04-Scene02-BomBerjalan"
            component={Kar04Scene02}
            durationInFrames={KAR4_S2.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="KAR04-Scene03-ZoomMeledak"
            component={Kar04Scene03}
            durationInFrames={KAR4_S3.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="KAR04-Scene04-PanikLembur"
            component={Kar04Scene04}
            durationInFrames={KAR4_S4.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="KAR04-Scene05-JebakanMeeting"
            component={Kar04Scene05}
            durationInFrames={KAR4_S5.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="KAR04-EndCard"
            component={Kar04EndCard}
            durationInFrames={KAR04_END_CARD_FRAMES}
            fps={30}
            width={1080}
            height={1920}
          />
        </Folder>
      </Folder>
      <Folder name="KAR05-KutukanAnakRajin-Part5">
        <Composition
          id="KAR05-IjalBersuara"
          component={Kar05Video}
          durationInFrames={KAR05_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Still
          id="KAR05-Thumbnail"
          component={Kar05Thumbnail}
          width={1080}
          height={1920}
        />
        <Folder name="Scenes">
          <Composition
            id="KAR05-Scene01-IzinBicara"
            component={Kar05Scene01}
            durationInFrames={KAR5_S1.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="KAR05-Scene02-MembongkarSistem"
            component={Kar05Scene02}
            durationInFrames={KAR5_S2.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="KAR05-Scene03-CounterOffer"
            component={Kar05Scene03}
            durationInFrames={KAR5_S3.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="KAR05-Scene04-MicDropResign"
            component={Kar05Scene04}
            durationInFrames={KAR5_S4.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="KAR05-Scene05-MelangkahKeluar"
            component={Kar05Scene05}
            durationInFrames={KAR5_S5.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="KAR05-QuoteEndCard"
            component={Kar05QuoteCard}
            durationInFrames={KAR05_QUOTE_CARD_FRAMES}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="KAR05-PostCreditExit"
            component={Kar05PostCredit}
            durationInFrames={KAR05_POST_CREDIT_FRAMES}
            fps={30}
            width={1080}
            height={1920}
          />
        </Folder>
      </Folder>
      <Folder name="YouTube-FullMovie-16x9">
        <Composition
          id="KAR-FullMovie-16x9"
          component={KarFullMovie16x9Video}
          durationInFrames={KAR_FULL_MOVIE_TOTAL_FRAMES}
          fps={30}
          width={1920}
          height={1080}
        />
        <Still
          id="KAR-FullMovie-Thumbnail-16x9"
          component={FullMovieThumbnail16x9}
          width={1920}
          height={1080}
        />
      </Folder>
    </Folder>
    <Folder name="S2-SusahnyaJadiMantanAnakRajin">
      <Folder name="S2-Ep01-OneMonthNotice">
        <Composition
          id="S2-Ep01-OneMonthNotice"
          component={S2Ep01Video}
          durationInFrames={S2_EP01_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Still
          id="S2-Ep01-Thumbnail"
          component={S2Ep01Thumbnail}
          width={1080}
          height={1920}
        />
        <Folder name="Scenes">
          <Composition
            id="S2Ep01-Scene00-ColdOpen"
            component={S2Ep01Scene00}
            durationInFrames={S2E1_S0.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="S2Ep01-TimeSkip-Day1"
            component={S2TimeSkipCard}
            durationInFrames={S2_EP01_TIMESKIP_FRAMES}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="S2Ep01-Scene01-KantorPagi"
            component={S2Ep01Scene01}
            durationInFrames={S2E1_S1.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="S2Ep01-Scene02-RuangHendra"
            component={S2Ep01Scene02}
            durationInFrames={S2E1_S2.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="S2Ep01-Scene03-KantorSiang"
            component={S2Ep01Scene03}
            durationInFrames={S2E1_S3.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
        </Folder>
      </Folder>
      <Folder name="S2-Ep02-CutiRasaKerja">
        <Composition
          id="S2-Ep02-CutiRasaKerja"
          component={S2Ep02Video}
          durationInFrames={S2_EP02_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Still
          id="S2-Ep02-Thumbnail"
          component={S2Ep02Thumbnail}
          width={1080}
          height={1920}
        />
        <Folder name="Scenes">
          <Composition
            id="S2Ep02-Scene01-Vlookup"
            component={S2Ep02Scene01}
            durationInFrames={S2E2_S1.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="S2Ep02-Scene02-MintaCuti"
            component={S2Ep02Scene02}
            durationInFrames={S2E2_S2.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="S2Ep02-TimeSkip-Day5"
            component={S2TimeSkipCard}
            durationInFrames={S2_EP02_TIMESKIP_FRAMES}
            fps={30}
            width={1080}
            height={1920}
            defaultProps={{ title: "DAY 5 / 30", subtitle: "HARI CUTI • KAMAR IJAL" }}
          />
          <Composition
            id="S2Ep02-Scene03-CutiKasur"
            component={S2Ep02Scene03}
            durationInFrames={S2E2_S3.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
        </Folder>
      </Folder>
      <Folder name="S2-Ep03-SeniPulangTengGo">
        <Composition
          id="S2-Ep03-SeniPulangTengGo"
          component={S2Ep03Video}
          durationInFrames={S2_EP03_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Still
          id="S2-Ep03-Thumbnail"
          component={S2Ep03Thumbnail}
          width={1080}
          height={1920}
        />
        <Folder name="Scenes">
          <Composition
            id="S2Ep03-Scene00-Klarifikasi"
            component={S2Ep03Scene00}
            durationInFrames={S2E3_S0.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="S2Ep03-TimeSkip-Day15"
            component={S2TimeSkipCard}
            durationInFrames={S2_EP03_TIMESKIP_FRAMES}
            fps={30}
            width={1080}
            height={1920}
            defaultProps={{ title: "DAY 15 / 30", subtitle: "SENI PULANG TENG-GO • KANTOR SORE" }}
          />
          <Composition
            id="S2Ep03-Scene01-PulangTengGo"
            component={S2Ep03Scene01}
            durationInFrames={S2E3_S1.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="S2Ep03-Scene02-RuangHendra"
            component={S2Ep03Scene02}
            durationInFrames={S2E3_S2.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="S2Ep03-Scene03-ParkiranMotor"
            component={S2Ep03Scene03}
            durationInFrames={S2E3_S3.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
        </Folder>
      </Folder>
      <Folder name="S2-Ep04-DramaPaklaring">
        <Composition
          id="S2-Ep04-DramaPaklaring"
          component={S2Ep04Video}
          durationInFrames={S2_EP04_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Still
          id="S2-Ep04-Thumbnail"
          component={S2Ep04Thumbnail}
          width={1080}
          height={1920}
        />
        <Folder name="Scenes">
          <Composition
            id="S2Ep04-Scene01-RuangHRD"
            component={S2Ep04Scene01}
            durationInFrames={S2E4_S1.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="S2Ep04-TimeSkip-Day28"
            component={S2TimeSkipCard}
            durationInFrames={S2_EP04_TIMESKIP_FRAMES}
            fps={30}
            width={1080}
            height={1920}
            defaultProps={{ title: "DAY 28 / 30", subtitle: "H-2 • KORIDOR KANTOR" }}
          />
          <Composition
            id="S2Ep04-Scene02-KoridorKantor"
            component={S2Ep04Scene02}
            durationInFrames={S2E4_S2.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="S2Ep04-Scene03-HMin1"
            component={S2Ep04Scene03}
            durationInFrames={S2E4_S3.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
        </Folder>
      </Folder>
      <Folder name="S2-Ep05-HariTerakhir">
        <Composition
          id="S2-Ep05-HariTerakhir"
          component={S2Ep05Video}
          durationInFrames={S2_EP05_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Still
          id="S2-Ep05-Thumbnail"
          component={S2Ep05Thumbnail}
          width={1080}
          height={1920}
        />
        <Folder name="Scenes">
          <Composition
            id="S2Ep05-Scene01-MomenJujurRaka"
            component={S2Ep05Scene01}
            durationInFrames={S2E5_S1.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="S2Ep05-Scene02-PamitLole"
            component={S2Ep05Scene02}
            durationInFrames={S2E5_S2.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="S2Ep05-Scene03-KeluarKantor"
            component={S2Ep05Scene03}
            durationInFrames={S2E5_S3.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="S2Ep05-TimeSkip-2Minggu"
            component={S2TimeSkipCard}
            durationInFrames={S2_EP05_TIMESKIP_FRAMES}
            fps={30}
            width={1080}
            height={1920}
            defaultProps={{ title: "2 MINGGU KEMUDIAN...", subtitle: "HARI BARU • MEETING CLIENT" }}
          />
          <Composition
            id="S2Ep05-Scene05-PostCredit"
            component={S2Ep05Scene05}
            durationInFrames={S2E5_S5.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
        </Folder>
      </Folder>
    </Folder>
    <Folder name="S4-TutupBuku">
      <Still
        id="S4-Ep05-Thumbnail"
        component={TutupBukuFinaleThumbnail}
        width={1080}
        height={1920}
      />
      <Still
        id="S4-Ep04-Thumbnail"
        component={SatuKeluargaThumbnail}
        width={1080}
        height={1920}
      />
      <Composition id="S4-Ep05-TutupBuku" component={TutupBuku} width={1080} height={1920} fps={30} durationInFrames={s4Ep5Frames} />
      <Composition
        id="S4-Ep04-SatuKeluarga"
        component={SatuKeluarga}
        width={1080}
        height={1920}
        fps={s4Ep4.fps}
        durationInFrames={s4Ep4Frames}
      />
      <Composition id="S4-Ep03-BukanKeponakanLagi" component={BukanKeponakanLagi} width={1080} height={1920} fps={s4Ep3.fps} durationInFrames={s4Ep3.totalDurationInFrames} />
      <Still
        id="S4-Ep03-Thumbnail"
        component={BukanKeponakanLagiThumbnail}
        width={1080}
        height={1920}
      />
      <Composition id="S4-Ep02-CatatanTambahan" component={CatatanTambahan} width={1080} height={1920} fps={s4Ep2.fps} durationInFrames={s4Ep2.totalDurationInFrames} />
      <Composition
        id="S4-Ep02-Thumbnail"
        component={CatatanTambahanThumbnail}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={1}
      />
      <Folder name="S4-Ep01-DelapanPagi">
        <Composition
          id="S4-Ep01-DelapanPagi"
          component={DelapanPagi.Video}
          durationInFrames={s4Ep1.totalDurationInFrames}
          fps={s4Ep1.fps}
          width={1080}
          height={1920}
        />
        <Still
          id="S4-Ep01-Thumbnail"
          component={DelapanPagiThumbnail}
          width={1080}
          height={1920}
        />
        <Folder name="Scenes">
          <Composition
            id="S4Ep01-Scene01-Audit"
            component={DelapanPagi.Scene01}
            durationInFrames={s4Ep1.scenes[0].durationInFrames}
            fps={s4Ep1.fps}
            width={1080}
            height={1920}
          />
          <Composition
            id="S4Ep01-Scene02-Nusantara"
            component={DelapanPagi.Scene02}
            durationInFrames={s4Ep1.scenes[1].durationInFrames}
            fps={s4Ep1.fps}
            width={1080}
            height={1920}
          />
          <Composition
            id="S4Ep01-Scene03-Saksi"
            component={DelapanPagi.Scene03}
            durationInFrames={s4Ep1.scenes[2].durationInFrames}
            fps={s4Ep1.fps}
            width={1080}
            height={1920}
          />
          <Composition
            id="S4Ep01-Scene04-Verifikasi"
            component={DelapanPagi.Scene04}
            durationInFrames={s4Ep1.scenes[3].durationInFrames}
            fps={s4Ep1.fps}
            width={1080}
            height={1920}
          />
        </Folder>
      </Folder>
    </Folder>
    <Folder name="S3-PosisiBerbalik">
      <Folder name="S3-Ep05-PosisiBerbalik">
        <Composition
          id="S3-Ep05-PosisiBerbalik"
          component={S3Ep05Video}
          durationInFrames={S3_EP05_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Still
          id="S3-Ep05-Thumbnail"
          component={S3Ep05Thumbnail}
          width={1080}
          height={1920}
        />
        <Folder name="Scenes">
          <Composition
            id="S3Ep05-Scene01-KeputusanObjektif"
            component={S3Ep05Scene01}
            durationInFrames={S3E5_S1.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="S3Ep05-Scene02-NusantaraPagi"
            component={S3Ep05Scene02}
            durationInFrames={S3E5_S2.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="S3Ep05-Scene03-SoreBersamaLole"
            component={S3Ep05Scene03}
            durationInFrames={S3E5_S3.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="S3Ep05-Scene05-PostCredit"
            component={S3Ep05Scene05}
            durationInFrames={S3E5_S5.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
        </Folder>
      </Folder>
      <Folder name="S3-Ep04-HariPenentuanTender">
        <Composition
          id="S3-Ep04-HariPenentuanTender"
          component={S3Ep04Video}
          durationInFrames={S3_EP04_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Still
          id="S3-Ep04-Thumbnail"
          component={S3Ep04Thumbnail}
          width={1080}
          height={1920}
        />
        <Folder name="Scenes">
          <Composition
            id="S3Ep04-Scene01-PembukaanFinal"
            component={S3Ep04Scene01}
            durationInFrames={S3E4_S1.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="S3Ep04-Scene02-TigaPertanyaan"
            component={S3Ep04Scene02}
            durationInFrames={S3E4_S2.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="S3Ep04-Scene03-RakaMeledakCliffhanger"
            component={S3Ep04Scene03}
            durationInFrames={S3E4_S3.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
        </Folder>
      </Folder>
      <Folder name="S3-Ep03-GiliranLolePengakuanRaka">
        <Composition
          id="S3-Ep03-GiliranLolePengakuanRaka"
          component={S3Ep03Video}
          durationInFrames={S3_EP03_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Still
          id="S3-Ep03-Thumbnail"
          component={S3Ep03Thumbnail}
          width={1080}
          height={1920}
        />
        <Folder name="Scenes">
          <Composition
            id="S3Ep03-Scene01-LemburKantorLama"
            component={S3Ep03Scene01}
            durationInFrames={S3E3_S1.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="S3Ep03-TimeSkip-2210"
            component={S2TimeSkipCard}
            durationInFrames={S3_EP03_TIMESKIP_FRAMES}
            fps={30}
            width={1080}
            height={1920}
            defaultProps={{
              title: "22:10",
              subtitle: "DI LUAR JAM KANTOR • VIDEO CALL",
              accentColor: "#4ade80",
              subtitleFontSize: 26,
            }}
          />
          <Composition
            id="S3Ep03-Scene02-LoleCurhatIjal"
            component={S3Ep03Scene02}
            durationInFrames={S3E3_S2.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="S3Ep03-Scene03-ChatRakaCliffhanger"
            component={S3Ep03Scene03}
            durationInFrames={S3E3_S3.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
        </Folder>
      </Folder>
      <Folder name="S3-Ep02-CultureShockWaMalam">
        <Composition
          id="S3-Ep02-CultureShockWaMalam"
          component={S3Ep02Video}
          durationInFrames={S3_EP02_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Still
          id="S3-Ep02-Thumbnail"
          component={S3Ep02Thumbnail}
          width={1080}
          height={1920}
        />
        <Folder name="Scenes">
          <Composition
            id="S3Ep02-Scene00-NgelesHendra"
            component={S3Ep02Scene00}
            durationInFrames={S3E2_S0.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="S3Ep02-TimeSkip-Sore1700"
            component={S2TimeSkipCard}
            durationInFrames={S3_EP02_TIMESKIP1_FRAMES}
            fps={30}
            width={1080}
            height={1920}
            defaultProps={{
              title: "SORE HARI • 17:00",
              subtitle: "MEJA KERJA • PT NUSANTARA",
              accentColor: "#2dd4bf",
              subtitleFontSize: 26,
            }}
          />
          <Composition
            id="S3Ep02-Scene01-KantorSehat"
            component={S3Ep02Scene01}
            durationInFrames={S3E2_S1.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="S3Ep02-TimeSkip-Malam2015"
            component={S2TimeSkipCard}
            durationInFrames={S3_EP02_TIMESKIP2_FRAMES}
            fps={30}
            width={1080}
            height={1920}
            defaultProps={{
              title: "MALAM HARI • 20:15",
              subtitle: "RUANG PAK HENDRA • KANTOR LAMA",
              accentColor: "#f59e0b",
              subtitleFontSize: 26,
            }}
          />
          <Composition
            id="S3Ep02-Scene02-HendraMalam"
            component={S3Ep02Scene02}
            durationInFrames={S3E2_S2.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="S3Ep02-Scene03-WaMalamCliffhanger"
            component={S3Ep02Scene03}
            durationInFrames={S3E2_S3.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
        </Folder>
      </Folder>
      <Folder name="S3-Ep01-SalahMejaPak">
        <Composition
          id="S3-Ep01-SalahMejaPak"
          component={S3Ep01Video}
          durationInFrames={S3_EP01_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Still
          id="S3-Ep01-Thumbnail"
          component={S3Ep01Thumbnail}
          width={1080}
          height={1920}
        />
        <Folder name="Scenes">
          <Composition
            id="S3Ep01-Scene01-KetemuMantanBos"
            component={S3Ep01Scene01}
            durationInFrames={S3E1_S1.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="S3Ep01-TimeSkip-10Menit"
            component={S2TimeSkipCard}
            durationInFrames={S3_EP01_TIMESKIP_FRAMES}
            fps={30}
            width={1080}
            height={1920}
            defaultProps={{
              title: "10 MENIT KEMUDIAN",
              subtitle: "KORIDOR • PT NUSANTARA",
              accentColor: "#2dd4bf",
              subtitleFontSize: 28,
            }}
          />
          <Composition
            id="S3Ep01-Scene02-LaporCoi"
            component={S3Ep01Scene02}
            durationInFrames={S3E1_S2.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
          <Composition
            id="S3Ep01-Scene03-SlideCliffhanger"
            component={S3Ep01Scene03}
            durationInFrames={S3E1_S3.durationInFrames}
            fps={30}
            width={1080}
            height={1920}
          />
        </Folder>
      </Folder>
    </Folder>
    <Folder name="Story-KokBisaGini">
      <Composition
        id="STORY-Ijal-OpenQnA"
        component={StoryIjalQna}
        durationInFrames={STORY_QNA_TIMING.durationInFrames}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="S2StoryCurhatWeekend"
        component={StoryCurhatWeekend}
        durationInFrames={S2_STORY_CURHAT_TOTAL_FRAMES}
        fps={S2_STORY_CURHAT_FPS}
        width={1080}
        height={1920}
      />
      <Still
        id="IGStory-HariIbu-Ijal-Thumbnail"
        component={IGStoryHariIbuIjalThumbnail}
        width={1080}
        height={1920}
      />
      <Still
        id="IGStory-LiburAtauMasuk-Box"
        component={StoryLiburKopiBox}
        width={1080}
        height={1920}
      />
      <Still
        id="IGStory-LiburAtauMasuk-Clean"
        component={StoryLiburKopiClean}
        width={1080}
        height={1920}
      />
      <Composition
        id="IGStory-HariIbu-Ijal"
        component={IGStoryHariIbuIjal}
        durationInFrames={HARI_IBU_TOTAL_FRAMES}
        fps={HARI_IBU_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="PromoYTFullStory"
        component={PromoYTFullStory}
        durationInFrames={PROMO_YT_TOTAL_FRAMES}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={PROMO_YT_DEFAULT_PROPS}
        calculateMetadata={calculatePromoYTFullMetadata}
      />
      <Folder name="REELS-IjalMenjawab-QnA">
        <Composition
          id="REELS-IjalMenjawab"
          component={ReelsIjalQnaVideo}
          durationInFrames={REELS_QNA_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Still
          id="REELS-QnA-Thumbnail"
          component={ReelsQnaThumbnail}
          width={1080}
          height={1920}
        />
      </Folder>
      <Folder name="S2-Bonus-Story">
        <Composition
          id="S2-Blooper-Tim39Parkiran"
          component={S2BlooperTim39ParkiranVideo}
          durationInFrames={S2_BLOOPER_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>
    </Folder>
    <Folder name="S2-Weekend-Ep01">
      <Composition
        id="S2-Weekend-Ep01-RotasiIT"
        component={S2WeekendEp01Video}
        durationInFrames={S2_WEEKEND_EP01_TOTAL_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Still
        id="S2-Weekend-Ep01-Thumbnail"
        component={S2WeekendEp01Thumbnail}
        width={1080}
        height={1920}
      />
      <Folder name="Scenes">
        <Composition
          id="S2WkEp01-Scene01-HookKondisiAwal"
          component={S2WkEp01Scene01}
          durationInFrames={S2WK1_S1.durationInFrames}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="S2WkEp01-Scene02-UsulRotasi"
          component={S2WkEp01Scene02}
          durationInFrames={S2WK1_S2.durationInFrames}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="S2WkEp01-TimeSkip-Minggu1"
          component={S2TimeSkipCard}
          durationInFrames={S2_WEEKEND_EP01_TIMESKIP_FRAMES}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{
            title: "MINGGU KE-1",
            subtitle: "SETELAH ROTASI • SISTEM MULAI ERROR",
            accentColor: "#f59e0b",
          }}
        />
        <Composition
          id="S2WkEp01-Scene03-EfekDomino"
          component={S2WkEp01Scene03}
          durationInFrames={S2WK1_S3.durationInFrames}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="S2WkEp01-Scene04-BalikDanPunchline"
          component={S2WkEp01Scene04}
          durationInFrames={S2WK1_S4.durationInFrames}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="S2WkEp01-Scene05-ClosingCta"
          component={S2WkEp01Scene05}
          durationInFrames={S2WK1_S5.durationInFrames}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>
      <Folder name="SW02-JebakanOdp150jt">
        <Composition
          id="SW02-JebakanOdp150jt"
          component={Sw02JebakanOdpVideo}
          durationInFrames={SW02_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Still
          id="SW02-Thumbnail"
          component={Sw02Thumbnail}
          width={1080}
          height={1920}
        />
        <Folder name="Scenes">
          <Composition id="SW02-Scene01-HookIntro" component={Sw02Scene01} durationInFrames={SW02_S1.durationInFrames} fps={30} width={1080} height={1920} />
          <Composition id="SW02-Scene02-OdpProbation" component={Sw02Scene02} durationInFrames={SW02_S2.durationInFrames} fps={30} width={1080} height={1920} />
          <Composition id="SW02-Scene03-LemburIjazah" component={Sw02Scene03} durationInFrames={SW02_S3.durationInFrames} fps={30} width={1080} height={1920} />
          <Composition id="SW02-Scene04-ResignPulang" component={Sw02Scene04} durationInFrames={SW02_S4.durationInFrames} fps={30} width={1080} height={1920} />
          <Composition id="SW02-Scene05-PlotTwistHrd" component={Sw02Scene05} durationInFrames={SW02_S5.durationInFrames} fps={30} width={1080} height={1920} />
          <Composition id="SW02-Scene06-DeadpanStreisand" component={Sw02Scene06} durationInFrames={SW02_S6.durationInFrames} fps={30} width={1080} height={1920} />
          <Composition id="SW02-Scene07-EndingCta" component={Sw02Scene07} durationInFrames={SW02_S7.durationInFrames} fps={30} width={1080} height={1920} />
        </Folder>
      </Folder>
      <Folder name="SW03-AdminGudang">
        <Composition
          id="SW03-AdminGudang"
          component={Sw03AdminGudangVideo}
          durationInFrames={SW03_TOTAL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Still
          id="SW03-Thumbnail"
          component={Sw03Thumbnail}
          width={1080}
          height={1920}
        />
        <Folder name="Scenes">
          <Composition id="SW03-Scene01-Hook" component={Sw03Scene01} durationInFrames={SW03_S1.durationInFrames} fps={30} width={1080} height={1920} />
          <Composition id="SW03-HostPreview" component={Sw03HostPreview} durationInFrames={SW03_HOST_PREVIEW_FRAMES} fps={30} width={1080} height={1920} />
          <Composition id="SW03-Scene02-HariAwal" component={Sw03Scene02} durationInFrames={SW03_S2.durationInFrames} fps={30} width={1080} height={1920} />
          <Composition id="SW03-Scene03-PelanRapi" component={Sw03Scene03} durationInFrames={SW03_S3.durationInFrames} fps={30} width={1080} height={1920} />
          <Composition id="SW03-Scene04-BebanBertambah" component={Sw03Scene04} durationInFrames={SW03_S4.durationInFrames} fps={30} width={1080} height={1920} />
          <Composition id="SW03-Scene05-PulangMalam" component={Sw03Scene05} durationInFrames={SW03_S5.durationInFrames} fps={30} width={1080} height={1920} />
          <Composition id="SW03-Scene06-PintuBaru" component={Sw03Scene06} durationInFrames={SW03_S6.durationInFrames} fps={30} width={1080} height={1920} />
          <Composition id="SW03-Scene07-TwistDuaOrang" component={Sw03Scene07} durationInFrames={SW03_S7.durationInFrames} fps={30} width={1080} height={1920} />
          <Composition id="SW03-Scene08-PayoffClosing" component={Sw03Scene08} durationInFrames={SW03_S8.durationInFrames} fps={30} width={1080} height={1920} />
        </Folder>
      </Folder>
    </Folder>
    </>
  );
};
