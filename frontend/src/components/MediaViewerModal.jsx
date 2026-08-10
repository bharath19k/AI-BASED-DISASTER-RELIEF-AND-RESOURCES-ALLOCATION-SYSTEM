import React from "react";
import { X, Image as ImageIcon, Video, FileText, Download } from "lucide-react";

export const MediaViewerModal = ({ isOpen, onClose, images = [], videos = [], title = "Incident Media Feeds" }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0E1726]/80 backdrop-blur-md animate-in fade-in">
      <div className="bg-[#17263B] text-white rounded-3xl max-w-4xl w-full p-6 space-y-6 shadow-2xl border border-white/10 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <ImageIcon className="w-5 h-5 text-[#00B4D8]" />
            <h3 className="text-lg font-display font-extrabold text-white">{title}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {images.length === 0 && videos.length === 0 ? (
          <p className="py-8 text-center text-xs font-body text-slate-400">No media files attached to this incident report.</p>
        ) : (
          <div className="space-y-6">
            {images.length > 0 && (
              <div className="space-y-3">
                <h4 className="text-xs font-heading font-extrabold uppercase text-[#00B4D8]">Field Photographs ({images.length})</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {images.map((img, i) => (
                    <div key={i} className="rounded-2xl overflow-hidden border border-white/10 bg-black/40 p-2">
                      <img src={img} alt={`Field Photo ${i + 1}`} className="w-full h-48 object-cover rounded-xl" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {videos.length > 0 && (
              <div className="space-y-3">
                <h4 className="text-xs font-heading font-extrabold uppercase text-[#00B4D8]">Field Video Feeds ({videos.length})</h4>
                <div className="grid grid-cols-1 gap-4">
                  {videos.map((vid, i) => (
                    <div key={i} className="rounded-2xl overflow-hidden border border-white/10 bg-black/40 p-2">
                      <video src={vid} controls className="w-full h-64 rounded-xl object-cover" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
