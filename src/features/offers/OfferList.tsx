import { useGetOffersQuery } from "../../app/api";
import { getErrorMessage } from "../../app/apiError";
import { formatPrice } from "../../app/labels";
import { Loading } from "../../components/ui/Loading";
import { StatusBadge } from "../listings/StatusBadge";
import styles from "./OfferList.module.css";

type OfferListProps = {
  listingId: string;
};

export function OfferList({ listingId }: OfferListProps) {
  const { data: offers, isLoading, error } = useGetOffersQuery(listingId);

  return (
    <div className={styles.box}>
      <h2>Ofertas {offers && `(${offers.length})`}</h2>
      {isLoading && <Loading />}
      {error && <p className="error">{getErrorMessage(error)}</p>}
      {offers?.length === 0 && <p>Todavía no hay ofertas.</p>}
      {offers?.map((offer) => (
        <div key={offer._id} className={styles.offer}>
          <span>{offer.buyer.name}</span>
          <strong>{formatPrice(offer.amount)}</strong>
          <StatusBadge status={offer.status} />
        </div>
      ))}
    </div>
  );
}
