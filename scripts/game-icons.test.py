"""Small offline tests for the link-only collector."""
import pathlib, runpy, unittest
m=runpy.run_path(str(pathlib.Path(__file__).with_name('game-icons.py')))
class ExactIDs(unittest.TestCase):
    def test_exact_and_platform_guards(self):
        a='01007EF00011E000'
        b='04000470212CE000'
        w=m['keys']([{'sourceId':a,'sourcePlatform':'Nintendo Switch'},{'sourceId':b,'sourcePlatform':'Nintendo Switch 2'},{'sourceId':a+','+b,'sourcePlatform':'Nintendo Switch 2'}])
        rows={'games':[[a,'Name','0'*64],[b,'Other','1'*64],['NCOM-70010000140340','Name','2'*64],[a[:-1]+'1','Name','3'*64]]}
        self.assertEqual(set(m['collect'](rows,w)),{a,b})
        self.assertEqual(m['collect'](rows,w)[b]['platform'],'Nintendo Switch 2')
    def test_conflicting_or_unapproved_addresses_are_omitted(self):
        a='01007EF00011E000'
        w={a:'Nintendo Switch'}
        self.assertEqual(m['collect']({'games':[[a,'X','0'*64],[a,'X','1'*64]]},w),{})
        self.assertEqual(m['collect']({'games':[[a,'X','https://img-eshop.cdn.nintendo.net.evil/i/'+'0'*64+'.jpg']]},w),{})
    def test_playstation_cover_must_match_the_store_release(self):
        key='CUSA03173'
        item={'source':'https://store.playstation.com/en-mt/product/EP9000-CUSA03173_00-BLOODBORNE0000EU',
              'url':'https://image.api.playstation.com/vulcan/img/rnd/202011/2320/E3hXKQ8iL9BJtAT8gR9nmIMF.png'}
        self.assertTrue(m['valid_ps4_art'](key,item))
        self.assertFalse(m['valid_ps4_art']('CUSA00900',item))
        self.assertFalse(m['valid_ps4_art'](key,{**item,'url':item['url'].replace('.png','.svg')}))
        self.assertFalse(m['valid_ps4_art'](key,{**item,'url':'https://image.api.playstation.com/cdn/UP9000/CUSA00900_00/base.png'}))
        self.assertEqual(m['ps4_keys']([{'sourcePlatform':'PS3','sourceId':key}]),{})
if __name__=='__main__': unittest.main()
