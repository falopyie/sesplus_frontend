import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import ReactiveButton from "reactive-button";
import swal from "sweetalert";
import { hideModal, showModal } from "utilities/ModalUtils";
import useUser from "hooks/useUser";
import {
  deleteDetailKalenderPendidikan,
  getDetailKalenderPendidikan,
} from "../../client/KalenderClient";
import { momentPackage } from "../../utilities/HelperUtils";
import NewModal from "../Shared/NewModal/NewModal";

const ModalDetailPendidikan = ({
  id,
  _getKalenderData,
  editDataPendidikan,
  setEditDataPendidikan,
}) => {
  const [calendarData, setCalendarData] = useState(null);

  const getData = async () => {
    const { data } = await getDetailKalenderPendidikan(parseInt(id));
    if (data) {
      setCalendarData(data?.kalender);
    }
  };

  const _deleteKalenderPendidikan = (id) => {
    swal({
      title: "Yakin ingin dihapus?",
      text: "Perhatikan kembali data yang ingin anda hapus",
      icon: "warning",
      buttons: true,
      dangerMode: true,
    }).then(async (willDelete) => {
      if (willDelete) {
        const { data, error } = await deleteDetailKalenderPendidikan(id);
        if (data) {
          toast.success(data?.message);
          hideModal("ModalDetailPendidikan");
          _getKalenderData();
        } else {
          toast.error(error?.message);
        }
      }
    });
  };

  useEffect(() => {
    if (id) {
      getData();
    }
  }, [id]);
  const { user } = useUser();

  // Fungsi untuk menentukan warna teks berdasarkan warna background
  function getContrastText(bgColor) {
    if (!bgColor) return "#000";
    // Hilangkan tanda # jika ada
    const color = bgColor.charAt(0) === "#" ? bgColor.substring(1, 7) : bgColor;
    // Ambil nilai RGB
    const r = parseInt(color.substring(0, 2), 16);
    const g = parseInt(color.substring(2, 4), 16);
    const b = parseInt(color.substring(4, 6), 16);
    // Rumus luminance
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    // Jika luminance < 0.5 maka background gelap, gunakan putih
    return luminance < 0.5 ? "#fff" : "#000";
  }

  return (
    <>
      <NewModal
        modalId="ModalDetailPendidikan"
        modalSize="md"
        whiteBackgroundHeader
        removeButtonClose
        title={
          <>
            <div
              className={`label-ss fs-12-ss fw-bold rounded-pill`}
              style={{
                backgroundColor: calendarData?.label?.warna,
                color: getContrastText(calendarData?.label?.warna),
                padding: "4px 12px",
                display: "inline-block",
              }}
            >
              {calendarData?.label?.nama}
            </div>
          </>
        }
        content={
          <>
            {/* Judul Nama Kegiatan */}
            <div className="mb-2">
              <h5 className="fw-bold color-primary">Nama Kegiatan</h5>
              <h3 className="color-dark fw-extrabold">{calendarData?.nama}</h3>
            </div>
            {/* Judul Tanggal */}
            <div className="mb-2">
              <h5 className="fw-bold color-primary">Tanggal</h5>
              <div className="d-flex align-items-center">
                <img src="/img/icon-tanggal.svg" alt="Tanggal" />
                <span className="color-primary ms-2">
                  {momentPackage(calendarData?.tanggalAwal).format(
                    "dddd, DD MMMM YYYY"
                  ) ===
                    momentPackage(calendarData?.tanggalAkhir).format(
                      "dddd, DD MMMM YYYY"
                    )
                    ? momentPackage(calendarData?.tanggalAwal).format(
                        "dddd, DD MMMM YYYY"
                      )
                    : `${momentPackage(calendarData?.tanggalAwal).format(
                        "dddd, DD MMMM YYYY"
                      )} - ${momentPackage(calendarData?.tanggalAkhir).format(
                        "dddd, DD MMMM YYYY"
                      )}`}
                </span>
              </div>
            </div>
          </>
        }
        aksiButton={
          user?.role === "siswa" ? null : (
            <>
              <ReactiveButton
                onClick={() => {
                  setEditDataPendidikan(calendarData);
                  hideModal("ModalDetailPendidikan");
                  showModal("ModalBuatKalenderPendidikan");
                }}
                color={"primary"}
                idleText={"Edit"}
                loadingText={"Diproses"}
                successText={"Berhasil"}
                errorText={"Gagal"}
                type={"button"}
                className={"btn btn-primary me-3"}
              />
              <ReactiveButton
                onClick={() => _deleteKalenderPendidikan(calendarData?.id)}
                color={"primary"}
                idleText={"Hapus"}
                loadingText={"Diproses"}
                successText={"Berhasil"}
                errorText={"Gagal"}
                type={"button"}
                data-bs-dismiss="modal"
                className={"btn btn-danger-ss rounded-pill ms-2"}
              />
            </>
          )
        }
      />
    </>
  );
};

export default ModalDetailPendidikan;
